import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  compareSpecificity,
  cssRules,
  specificity,
  subjectClasses,
} from './helpers/css-specificity';

// The library's CSS and Vuetify's load in an order the app decides: in vigilant-harvest-app,
// Vuetify's VBtn.css loads after the library's. Both sit in @layer vuetify-components, so a
// library rule wins in every order only when it is more specific than each Vuetify rule that sets
// the same property on the same element

// Vitest runs from the project's root. Its VM workers give no usable import.meta.url
const vuetifyCss = (component: string) =>
  readFileSync(resolve('node_modules/vuetify/lib/components', `${component}.css`), 'utf-8');

const libraryCss = (path: string) => {
  const source = readFileSync(resolve('src', path), 'utf-8');
  return [...source.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((match) => match[1]).join();
};

describe('the CSS wins whatever order it loads in', () => {
  describe('FrBtn wrap', () => {
    const ours = cssRules(libraryCss('components/FrBtn/FrBtn.vue')).filter((rule) =>
      rule.selector.includes('fr-btn--wrap'),
    );
    // A wrapped button is never an icon button, and FrBtn never stacks its icon
    const theirs = cssRules(vuetifyCss('VBtn/VBtn')).filter(
      (rule) => !/v-btn--(icon|stacked)/.test(rule.selector),
    );

    it('has rules to check', () => {
      expect(ours.length).toBeGreaterThanOrEqual(3);
    });

    it.each(ours.map((rule) => [rule.selector, rule]))(
      '%s is more specific than each VBtn rule it overrides',
      (_, rule) => {
        const subject = subjectClasses(rule.selector).find((name) => name.startsWith('v-btn'))!;
        const rivals = theirs.filter(
          (theirRule) =>
            subjectClasses(theirRule.selector).some(
              (name) => name === subject || name.startsWith(`${subject}--`),
            ) && theirRule.properties.some((property) => rule.properties.includes(property)),
        );

        for (const rival of rivals) {
          expect(
            compareSpecificity(specificity(rule.selector), specificity(rival.selector)),
            `${rule.selector} against ${rival.selector}`,
          ).toBeGreaterThan(0);
        }
      },
    );
  });
});

describe('FrDiary fill', () => {
  // The rules on the root, a VRow. The columns' rules have no Vuetify rival
  const ours = cssRules(libraryCss('components/FrDiary/FrDiary.vue')).filter((rule) =>
    subjectClasses(rule.selector).includes('fr-diary--fill'),
  );
  const theirs = cssRules(vuetifyCss('VGrid/VGrid')).filter((rule) =>
    subjectClasses(rule.selector).includes('v-row'),
  );

  it('has rules to check', () => {
    expect(ours.length).toBeGreaterThanOrEqual(1);
  });

  // Losing to .v-row's flex-wrap lets the columns wrap to their content's height, so they
  // never scroll
  it.each(ours.map((rule) => [rule.selector, rule]))(
    '%s is more specific than each VRow rule it overrides',
    (_, rule) => {
      const rivals = theirs.filter((theirRule) =>
        theirRule.properties.some((property) => rule.properties.includes(property)),
      );
      expect(rivals.length).toBeGreaterThanOrEqual(1);

      for (const rival of rivals) {
        expect(
          compareSpecificity(specificity(rule.selector), specificity(rival.selector)),
          `${rule.selector} against ${rival.selector}`,
        ).toBeGreaterThan(0);
      }
    },
  );
});

describe('specificity', () => {
  it.each([
    ['.v-btn', [0, 1, 0]],
    ['.v-btn.v-btn--density-default', [0, 2, 0]],
    ['.v-btn.fr-btn.fr-btn--wrap .v-btn__content', [0, 4, 0]],
    ['.fr-card--wrap-title > .v-card-item :is(.v-card-title, .v-card-subtitle)', [0, 3, 0]],
    ['.v-card:not(.v-card--variant-text, .v-card--variant-plain)', [0, 2, 0]],
    [':where(.a .b) .c', [0, 1, 0]],
    ['tr[aria-selected="true"] > td::before', [0, 1, 3]],
    ['#app .v-btn:hover', [1, 2, 0]],
  ] as const)('of %s is %j', (selector, expected) => {
    expect(specificity(selector)).toEqual(expected);
  });

  it('reads each selector of a list, inside layers and media queries', () => {
    const rules = cssRules(`
      @layer a { @media (min-width: 1px) { .x, .y > .z { color: red; margin: 0 } } }
      /* .comment { color: blue } */
    `);

    expect(rules).toEqual([
      { selector: '.x', properties: ['color', 'margin'] },
      { selector: '.y > .z', properties: ['color', 'margin'] },
    ]);
    expect(subjectClasses('.y > .z.w::after')).toEqual(['z', 'w']);
  });
});

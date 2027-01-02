import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// jsdom has no layout, so it can't show that the page stays where it is. These check that the rule
// is there, and that Vuetify still has the one it overrides: an upgrade that renames the class
// would otherwise bring the moved page back with nothing to show it
const read = (path: string) =>
  readFileSync(resolve(path), 'utf-8').replace(/\/\*[\s\S]*?\*\//g, '');

/** What the rule with exactly this selector sets, or undefined without one */
function declarations(css: string, selector: string): Record<string, string> | undefined {
  for (const [, prelude, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (prelude!.trim() === selector) {
      return Object.fromEntries(
        body!
          .split(';')
          .filter((line) => line.includes(':'))
          .map((line) => line.split(':').map((part) => part.trim())),
      );
    }
  }
  return undefined;
}

const SELECTOR = 'html.v-overlay-scroll-blocked';

describe('the scroll lock under a dialog', () => {
  const ours = read('src/styles/scroll-lock.css');

  it('stops the scroll without moving the page', () => {
    expect(declarations(ours, SELECTOR)).toEqual({
      position: 'static',
      height: 'auto',
      'overflow-y': 'hidden',
    });
  });

  it('is outside any layer, so it wins whatever order the CSS loads in', () => {
    expect(ours).not.toContain('@layer');
  });

  it('overrides a rule that Vuetify still has', () => {
    const theirs = read('node_modules/vuetify/lib/components/VOverlay/VOverlay.css');

    expect(declarations(theirs, SELECTOR)).toMatchObject({ position: 'fixed', height: '100%' });
  });

  it.each(['FrDialog', 'FrCommandPalette'])('comes with %s', (name) => {
    expect(read(`src/components/${name}/${name}.vue`)).toContain(
      '<style src="../../styles/scroll-lock.css"></style>',
    );
  });
});

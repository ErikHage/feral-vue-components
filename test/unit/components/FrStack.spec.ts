import { h } from 'vue';
import { FrStack } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const children = () => [h('div', { class: 'child' }, 'A'), h('div', { class: 'child' }, 'B')];

describe('FrStack', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('is a div marked fr-stack, holding its children', () => {
    const wrapper = mountWithVuetify(FrStack, { slots: { default: children } });

    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toContain('fr-stack');
    expect(wrapper.findAll('.fr-stack > .child').map((child) => child.text())).toEqual(['A', 'B']);
  });

  it('spaces its children 12px apart and leaves them stretched, by default', () => {
    const wrapper = mountWithVuetify(FrStack);

    expect(wrapper.classes().sort()).toEqual(['fr-stack', 'ga-3']);
    expect(wrapper.attributes('style')).toBeUndefined();
  });

  it('spaces its children 4px apart with gap small', () => {
    const wrapper = mountWithVuetify(FrStack, { props: { gap: 'small' } });

    expect(wrapper.classes()).toContain('ga-1');
    expect(wrapper.classes()).not.toContain('ga-3');
  });

  it.each(['start', 'center', 'end', 'stretch'] as const)(
    'aligns its children with align %s',
    (align) => {
      const wrapper = mountWithVuetify(FrStack, { props: { align } });

      expect(wrapper.classes().filter((name) => name.startsWith('align-'))).toEqual([
        `align-${align}`,
      ]);
    },
  );

  it('gives the last child the spare height with grow-last', () => {
    const wrapper = mountWithVuetify(FrStack, { props: { growLast: true } });

    expect(wrapper.classes()).toContain('fr-stack--grow-last');
  });

  it("fills its parent's height with fill", () => {
    const wrapper = mountWithVuetify(FrStack, { props: { fill: true } });

    expect(wrapper.classes()).toContain('fr-stack--fill');
  });

  it('lets the last child give up height it has no room for with fill and shrink-last', () => {
    const wrapper = mountWithVuetify(FrStack, { props: { fill: true, shrinkLast: true } });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['fr-stack--fill', 'fr-stack--shrink-last']),
    );
    expect(wrapper.classes()).not.toContain('fr-stack--grow-last');
  });

  it.each([
    [480, '480px'],
    ['480', '480px'],
    ['40rem', '40rem'],
    [0, '0px'],
  ])('caps its width at max-width %j as %s', (maxWidth, css) => {
    const wrapper = mountWithVuetify(FrStack, { props: { maxWidth } });

    expect(wrapper.attributes('style')).toBe(`max-width: ${css};`);
  });

  it.each([
    [320, '320px'],
    ['320', '320px'],
    ['50vh', '50vh'],
  ])('is at least min-height %j tall, as %s', (minHeight, css) => {
    const wrapper = mountWithVuetify(FrStack, { props: { minHeight } });

    expect(wrapper.attributes('style')).toBe(`min-height: ${css};`);
  });

  it('takes max-width and min-height together', () => {
    const wrapper = mountWithVuetify(FrStack, { props: { maxWidth: 480, minHeight: '50vh' } });

    expect(wrapper.attributes('style')).toBe('max-width: 480px; min-height: 50vh;');
  });

  it("passes through attributes, merging its classes and style with the caller's", () => {
    const wrapper = mountWithVuetify(FrStack, {
      props: { maxWidth: 480 },
      attrs: { class: 'mb-4', style: 'padding: 8px', 'data-test': 'form' },
    });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-stack', 'ga-3', 'mb-4']));
    expect(wrapper.attributes('style')).toContain('max-width: 480px');
    expect(wrapper.attributes('style')).toContain('padding: 8px');
    expect(wrapper.attributes('data-test')).toBe('form');
  });
});

import { h } from 'vue';
import { FrInline } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const children = () => [h('div', { class: 'child' }, 'A'), h('div', { class: 'child' }, 'B')];

describe('FrInline', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('is a div marked fr-inline, holding its children', () => {
    const wrapper = mountWithVuetify(FrInline, { slots: { default: children } });

    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toContain('fr-inline');
    expect(wrapper.findAll('.fr-inline > .child').map((child) => child.text())).toEqual(['A', 'B']);
  });

  it('centres its children, 12px apart, on one row, by default', () => {
    const wrapper = mountWithVuetify(FrInline);

    expect(wrapper.classes().sort()).toEqual(['align-center', 'fr-inline', 'ga-3']);
  });

  it('spaces its children 4px apart with gap small', () => {
    const wrapper = mountWithVuetify(FrInline, { props: { gap: 'small' } });

    expect(wrapper.classes()).toContain('ga-1');
    expect(wrapper.classes()).not.toContain('ga-3');
  });

  it.each(['start', 'center', 'end', 'baseline', 'stretch'] as const)(
    'aligns its children with align %s',
    (align) => {
      const wrapper = mountWithVuetify(FrInline, { props: { align } });

      expect(wrapper.classes().filter((name) => name.startsWith('align-'))).toEqual([
        `align-${align}`,
      ]);
    },
  );

  it.each(['start', 'center', 'end', 'space-between', 'space-around', 'space-evenly'] as const)(
    'shares out the spare width with justify %s',
    (justify) => {
      const wrapper = mountWithVuetify(FrInline, { props: { justify } });

      expect(wrapper.classes()).toContain(`justify-${justify}`);
    },
  );

  it('wraps its children onto more rows with wrap', () => {
    expect(mountWithVuetify(FrInline, { props: { wrap: true } }).classes()).toContain('flex-wrap');
  });

  it('marks its children to share the spare width with grow', () => {
    expect(mountWithVuetify(FrInline, { props: { grow: true } }).classes()).toContain(
      'fr-inline--grow',
    );
    expect(mountWithVuetify(FrInline).classes()).not.toContain('fr-inline--grow');
  });

  it("passes through attributes, merging its classes with the caller's", () => {
    const wrapper = mountWithVuetify(FrInline, {
      attrs: { class: 'mb-4', 'data-test': 'actions' },
    });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-inline', 'ga-3', 'mb-4']));
    expect(wrapper.attributes('data-test')).toBe('actions');
  });
});

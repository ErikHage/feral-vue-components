import { h } from 'vue';
import { VRow } from 'vuetify/components';
import { FrCol, FrRow } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrRow', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VRow', () => {
    const wrapper = mountWithVuetify(FrRow);

    expect(wrapper.findAllComponents(VRow)).toHaveLength(1);
    expect(wrapper.classes()).toContain('v-row');
  });

  it('holds its columns in the default slot', () => {
    const wrapper = mountWithVuetify(FrRow, {
      slots: { default: () => [h(FrCol, () => 'A'), h(FrCol, () => 'B')] },
    });

    expect(wrapper.findAll('.v-row > .fr-col').map((col) => col.text())).toEqual(['A', 'B']);
  });

  it('keeps the gutters and marks fr-row, for the standard gap, by default', () => {
    const wrapper = mountWithVuetify(FrRow);

    expect(wrapper.findComponent(VRow).props('noGutters')).toBe(false);
    expect(wrapper.classes()).toContain('fr-row');
    expect(wrapper.classes()).not.toContain('v-row--no-gutters');
  });

  it("removes the gutters and the fr-row class with spacing 'none'", () => {
    const wrapper = mountWithVuetify(FrRow, { props: { spacing: 'none' } });

    expect(wrapper.findComponent(VRow).props('noGutters')).toBe(true);
    expect(wrapper.classes()).toContain('v-row--no-gutters');
    expect(wrapper.classes()).not.toContain('fr-row');
  });

  it.each([
    ['align', 'start', 'align-start'],
    ['align', 'center', 'align-center'],
    ['align', 'end', 'align-end'],
    ['align', 'baseline', 'align-baseline'],
    ['align', 'stretch', 'align-stretch'],
    ['justify', 'start', 'justify-start'],
    ['justify', 'center', 'justify-center'],
    ['justify', 'end', 'justify-end'],
    ['justify', 'space-between', 'justify-space-between'],
    ['justify', 'space-around', 'justify-space-around'],
    ['justify', 'space-evenly', 'justify-space-evenly'],
  ])('renders %s %s as the %s class, not as a VRow prop', (prop, value, className) => {
    const wrapper = mountWithVuetify(FrRow, { props: { [prop]: value } });

    expect(wrapper.classes()).toContain(className);
    expect(wrapper.findComponent(VRow).props(prop as 'align')).toBeNull();
  });

  it('renders no alignment class without the props', () => {
    const wrapper = mountWithVuetify(FrRow);

    expect(wrapper.classes().filter((name) => /^(align|justify)-/.test(name))).toEqual([]);
  });

  it.each([
    ['spacing', 'huge'],
    ['align', 'sideways'],
    ['justify', 'sideways'],
  ])('warns about a %s of %s', (prop, value) => {
    mountWithVuetify(FrRow, { props: { [prop]: value } });

    const [message] = warn.mock.calls.map((call: unknown[]) => String(call[0]));
    warn.mockClear();

    expect(message).toContain(`custom validator check failed for prop "${prop}"`);
  });

  it("ignores the caller's no-gutters, so the spacing stays the standard gap", () => {
    const wrapper = mountWithVuetify(FrRow, { attrs: { noGutters: true } });

    expect(wrapper.findComponent(VRow).props('noGutters')).toBe(false);
    expect(wrapper.classes()).toContain('fr-row');
  });

  it("keeps the caller's classes and attributes beside fr-row", () => {
    const wrapper = mountWithVuetify(FrRow, {
      attrs: { class: 'plot-row', 'data-test': 'row', tag: 'section' },
    });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-row', 'fr-row', 'plot-row']));
    expect(wrapper.attributes('data-test')).toBe('row');
    expect(wrapper.element.tagName).toBe('SECTION');
  });
});

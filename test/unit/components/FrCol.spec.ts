import { defineComponent, h } from 'vue';
import { VCol, VRow } from 'vuetify/components';
import { FrCol } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrCol', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VCol, marked fr-col', () => {
    const wrapper = mountWithVuetify(FrCol);

    expect(wrapper.findAllComponents(VCol)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-col', 'fr-col']));
  });

  it('renders the default slot as the column content', () => {
    const wrapper = mountWithVuetify(FrCol, {
      slots: { default: () => h('p', { class: 'body' }, 'Tomatoes') },
    });

    expect(wrapper.find('.fr-col > .body').text()).toBe('Tomatoes');
  });

  it('spans the columns given at each screen size', () => {
    const wrapper = mountWithVuetify(FrCol, {
      props: { cols: 12, sm: '8', md: 6, lg: 4, xl: 3 },
    });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining([
        'v-col--cols-12',
        'v-col--cols-sm-8',
        'v-col--cols-md-6',
        'v-col--cols-lg-4',
        'v-col--cols-xl-3',
      ]),
    );
  });

  it("fits its content with 'auto', and shares the row from a size up with true", () => {
    const wrapper = mountWithVuetify(FrCol, { props: { cols: 'auto', md: true } });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-col--cols-auto', 'v-col--md']));
  });

  it('reads a bare attribute, such as sm, as true', () => {
    const wrapper = mountWithVuetify(FrCol, { attrs: { sm: '' } });

    expect(wrapper.findComponent(VCol).props('sm')).toBe(true);
    expect(wrapper.classes()).toContain('v-col--sm');
  });

  it('shares the row equally with no span given', () => {
    const wrapper = mountWithVuetify(FrCol);

    expect(wrapper.classes().filter((name) => name.startsWith('v-col--'))).toEqual([]);
  });

  it.each([0, 13, 'wide', false])('warns about a span of %s', (span) => {
    // @ts-expect-error not a span, on purpose
    mountWithVuetify(FrCol, { props: { cols: span } });

    const [message] = warn.mock.calls.map((call: unknown[]) => String(call[0]));
    warn.mockClear();

    expect(message).toContain('custom validator check failed for prop "cols"');
  });

  it('sits in a VRow beside VCols', () => {
    const Host = defineComponent({
      render: () =>
        h(VRow, () => [h(FrCol, { cols: 6 }, () => 'A'), h(VCol, { cols: 6 }, () => 'B')]),
    });
    const wrapper = mountWithVuetify(Host);

    expect(wrapper.findAll('.v-row > .v-col').map((col) => col.text())).toEqual(['A', 'B']);
  });

  it("passes through attributes and classes, but its spans win over the caller's", () => {
    const wrapper = mountWithVuetify(FrCol, {
      props: { cols: 6 },
      attrs: { class: 'plot-col', 'data-test': 'col', id: 'plot' },
    });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-col', 'fr-col', 'plot-col']));
    expect(wrapper.attributes()).toMatchObject({ 'data-test': 'col', id: 'plot' });
    expect(wrapper.classes()).toContain('v-col--cols-6');
  });
});

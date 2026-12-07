import { h } from 'vue';
import { VListSubheader } from 'vuetify/components';
import { FrListHeader } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrListHeader', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VListSubheader, marked fr-list-header', () => {
    const wrapper = mountWithVuetify(FrListHeader, { props: { title: 'Herbs' } });

    expect(wrapper.findAllComponents(VListSubheader)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-list-subheader', 'fr-list-header']),
    );
  });

  it('shows its default slot as the text', () => {
    const wrapper = mountWithVuetify(FrListHeader, { slots: { default: 'Herbs' } });

    expect(wrapper.find('.v-list-subheader__text').text()).toBe('Herbs');
  });

  it('shows its title without a slot', () => {
    const wrapper = mountWithVuetify(FrListHeader, { props: { title: 'Fruit' } });

    expect(wrapper.find('.v-list-subheader__text').text()).toBe('Fruit');
  });

  it('shows the slot over the title when given both', () => {
    const wrapper = mountWithVuetify(FrListHeader, {
      props: { title: 'Fruit' },
      slots: { default: () => h('em', 'Herbs') },
    });

    expect(wrapper.find('.v-list-subheader__text').text()).toBe('Herbs');
  });

  it('is a div unless given a heading level', () => {
    const wrapper = mountWithVuetify(FrListHeader, { props: { title: 'Herbs' } });

    expect(wrapper.element.tagName).toBe('DIV');
  });

  it.each([2, 3, 4, 5, 6] as const)('is an h%i at heading level %i', (level) => {
    const wrapper = mountWithVuetify(FrListHeader, {
      props: { title: 'Herbs', headingLevel: level },
    });

    expect(wrapper.element.tagName).toBe(`H${level}`);
  });

  it.each([1, 7])('rejects heading level %i', (level) => {
    mountWithVuetify(FrListHeader, {
      props: { title: 'Herbs', headingLevel: level as 2 },
    });

    expect(String(warn.mock.calls[0]?.[0])).toContain(
      'custom validator check failed for prop "headingLevel"',
    );
    warn.mockReset();
  });

  it("passes VListSubheader's other props through, untyped", () => {
    const wrapper = mountWithVuetify(FrListHeader, {
      props: { title: 'Herbs' },
      attrs: { color: 'primary', inset: true, sticky: true },
    });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining([
        'text-primary',
        'v-list-subheader--inset',
        'v-list-subheader--sticky',
      ]),
    );
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrListHeader, {
      props: { title: 'Herbs' },
      attrs: { class: 'mt-2', 'data-test': 'header' },
    });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-list-subheader', 'fr-list-header', 'mt-2']),
    );
    expect(wrapper.attributes('data-test')).toBe('header');
  });
});

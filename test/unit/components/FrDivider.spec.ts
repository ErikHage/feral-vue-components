import { h } from 'vue';
import { VDivider } from 'vuetify/components';
import { FrDivider } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrDivider', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VDivider, marked fr-divider', () => {
    const wrapper = mountWithVuetify(FrDivider);

    expect(wrapper.findAllComponents(VDivider)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-divider', 'fr-divider']));
  });

  it('is a plain line across without a slot', () => {
    const wrapper = mountWithVuetify(FrDivider);

    expect(wrapper.element.tagName).toBe('HR');
    expect(wrapper.classes()).not.toContain('v-divider--vertical');
    expect(wrapper.find('.v-divider__content').exists()).toBe(false);
  });

  it('stands upright with vertical', () => {
    const wrapper = mountWithVuetify(FrDivider, { props: { vertical: true } });

    expect(wrapper.classes()).toContain('v-divider--vertical');
  });

  it('sets the default slot in the middle of the line as a small, quieter label', () => {
    const wrapper = mountWithVuetify(FrDivider, { slots: { default: () => 'Sowing' } });

    const label = wrapper.find('.v-divider__content .fr-divider__label');
    expect(label.text()).toBe('Sowing');
    expect(label.classes()).toEqual(
      expect.arrayContaining(['text-body-small', 'text-medium-emphasis']),
    );
    expect(wrapper.findAll('.v-divider__wrapper hr')).toHaveLength(2);
  });

  it('keeps its look whatever VDivider props the caller passes', () => {
    const divider = mountWithVuetify(FrDivider, {
      attrs: { inset: true, thickness: 3, color: 'primary', variant: 'dashed', opacity: 1 },
    }).findComponent(VDivider);

    expect(divider.props()).toMatchObject({ inset: false, variant: 'solid' });
    expect(divider.props('thickness')).toBeUndefined();
    expect(divider.props('color')).toBeUndefined();
    expect(divider.props('opacity')).toBeUndefined();
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrDivider, {
      attrs: { class: 'my-4', 'data-test': 'divider' },
      slots: { default: () => h('span', 'or') },
    });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-divider', 'my-4']));
    expect(wrapper.attributes('data-test')).toBe('divider');
  });
});

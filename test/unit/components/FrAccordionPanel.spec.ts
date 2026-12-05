import { defineComponent, h, type Slots } from 'vue';
import {
  VExpansionPanel,
  VExpansionPanels,
  VExpansionPanelText,
  VExpansionPanelTitle,
} from 'vuetify/components';
import { FrAccordionPanel, type FrAccordionPanelTitleScope } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

/** A panel only works inside a group, so every test mounts one inside VExpansionPanels */
function mountPanel(
  props: Record<string, unknown> = {},
  slots: Record<string, (scope: FrAccordionPanelTitleScope) => unknown> = {},
  groupProps: Record<string, unknown> = {},
) {
  const Host = defineComponent({
    render: () =>
      h(VExpansionPanels, groupProps, () => h(FrAccordionPanel, props, slots as unknown as Slots)),
  });
  return mountWithVuetify(Host);
}

describe('FrAccordionPanel', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders one VExpansionPanel holding one title and one text', () => {
    const wrapper = mountPanel({ title: 'Seeds', text: 'Sow in March' });

    expect(wrapper.findAllComponents(VExpansionPanel)).toHaveLength(1);
    expect(wrapper.findAllComponents(VExpansionPanelTitle)).toHaveLength(1);
    expect(wrapper.findAllComponents(VExpansionPanelText)).toHaveLength(1);
    expect(wrapper.find('.v-expansion-panel').classes()).toContain('fr-accordion-panel');
  });

  it('renders the title and text props, the title spanning the row', () => {
    const wrapper = mountPanel(
      { title: 'Seeds', text: 'Sow in March', value: 'seeds' },
      {},
      { modelValue: ['seeds'] },
    );

    expect(wrapper.find('.v-expansion-panel-title .fr-accordion-panel__title').text()).toBe(
      'Seeds',
    );
    expect(wrapper.find('.v-expansion-panel-text').text()).toBe('Sow in March');
  });

  it('prefers the title and default slots over the props', () => {
    const wrapper = mountPanel(
      { title: 'Prop title', text: 'Prop text', value: 'p' },
      {
        title: () => h('b', { class: 'slot-title' }, 'Slot title'),
        default: () => h('p', { class: 'slot-body' }, 'Slot body'),
      },
      { modelValue: ['p'] },
    );

    expect(wrapper.find('.fr-accordion-panel__title .slot-title').text()).toBe('Slot title');
    expect(wrapper.find('.slot-body').text()).toBe('Slot body');
    expect(wrapper.text()).not.toContain('Prop');
  });

  it('gives the title slot { expanded }, and nothing else', async () => {
    let seen: FrAccordionPanelTitleScope | undefined;
    const wrapper = mountPanel(
      {},
      {
        title: (scope) => {
          seen = scope;
          return h('span', { class: 'state' }, String(scope.expanded));
        },
      },
    );

    expect(wrapper.find('.state').text()).toBe('false');
    expect(seen).toEqual({ expanded: false });
    await wrapper.find('.v-expansion-panel-title').trigger('click');
    expect(wrapper.find('.state').text()).toBe('true');
  });

  it("keeps Vuetify's expand icon, and an actions slot no longer replaces it", () => {
    const wrapper = mountPanel(
      { title: 'Seeds', expandIcon: 'mdi-plus' },
      { actions: () => h('span', { class: 'act' }, 'Act') },
    );

    expect(wrapper.find('.v-expansion-panel-title__icon .mdi-plus').exists()).toBe(true);
    expect(wrapper.find('.act').exists()).toBe(false);
  });

  it('opens when the group selects its value', () => {
    const wrapper = mountPanel({ title: 'Seeds', value: 'seeds' }, {}, { modelValue: ['seeds'] });

    expect(wrapper.find('.v-expansion-panel').classes()).toContain('v-expansion-panel--active');
  });

  it('is disabled with disabled', () => {
    const wrapper = mountPanel({ title: 'Seeds', disabled: true });

    expect(wrapper.findComponent(VExpansionPanel).props('disabled')).toBe(true);
    expect(wrapper.find('.v-expansion-panel').classes()).toContain('v-expansion-panel--disabled');
  });

  it('gives its title row <id>-header, and none without an id', () => {
    const withId = mountPanel({ title: 'Seeds', id: 'seeds' });
    expect(withId.find('.v-expansion-panel').attributes('id')).toBe('seeds');
    expect(withId.find('.v-expansion-panel-title').attributes('id')).toBe('seeds-header');
    withId.unmount();

    const without = mountPanel({ title: 'Seeds' });
    expect(without.find('.v-expansion-panel').attributes('id')).toBeUndefined();
    expect(without.find('.v-expansion-panel-title').attributes('id')).toBeUndefined();
  });

  it("passes other VExpansionPanel props through to the title's children", () => {
    const wrapper = mountPanel({ title: 'Seeds', hideActions: true });

    expect(wrapper.find('.v-expansion-panel-title__icon').exists()).toBe(false);
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountPanel({ class: 'plot-panel', 'data-test': 'panel' });
    const panel = wrapper.find('.v-expansion-panel');

    expect(panel.classes()).toEqual(
      expect.arrayContaining(['v-expansion-panel', 'fr-accordion-panel', 'plot-panel']),
    );
    expect(panel.attributes()).toMatchObject({ 'data-test': 'panel' });
  });
});

import { h } from 'vue';
import { VChip, VChipGroup } from 'vuetify/components';
import { FrChipGroup } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const PLANTS = ['tomato', 'basil', 'squash'];

const STAGES = [
  { id: 1, name: 'Sown', hue: 'info', icon: 'mdi-seed-outline' },
  { id: 2, name: 'Growing', hue: 'success', icon: 'mdi-sprout' },
  { id: 3, name: 'Harvested' },
];

describe('FrChipGroup', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  const mountGroup = (props: Record<string, unknown> = {}, options: object = {}) =>
    mountWithVuetify(FrChipGroup, { props: { options: PLANTS, ...props }, ...options });

  const chipTexts = (wrapper: ReturnType<typeof mountGroup>) =>
    wrapper.findAll('.v-chip').map((chip) => chip.text());

  it('renders one VChipGroup, marked fr-chip-group, with a small filter chip per option', () => {
    const wrapper = mountGroup();
    const group = wrapper.findComponent(VChipGroup);

    expect(wrapper.findAllComponents(VChipGroup)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-chip-group', 'fr-chip-group']));
    expect(wrapper.attributes('role')).toBe('group');
    expect(group.props()).toMatchObject({ mandatory: true, multiple: false, column: false });
    expect(chipTexts(wrapper)).toEqual(PLANTS);
    for (const chip of wrapper.findAllComponents(VChip)) {
      expect(chip.props()).toMatchObject({ size: 'small', filter: true, variant: 'tonal' });
      expect(chip.classes()).toContain('fr-chip');
      expect(chip.attributes('role')).toBe('button');
    }
  });

  it('picks through v-model, telling each chip whether it is pressed', async () => {
    const onUpdate = vi.fn();
    const wrapper = mountGroup({ modelValue: 'basil', 'onUpdate:modelValue': onUpdate });

    expect(wrapper.find('.v-chip--selected').text()).toBe('basil');
    expect(wrapper.findAll('.v-chip').map((chip) => chip.attributes('aria-pressed'))).toEqual([
      'false',
      'true',
      'false',
    ]);
    await wrapper.findAll('.v-chip')[2]?.trigger('click');

    expect(onUpdate).toHaveBeenLastCalledWith('squash');
  });

  it('keeps the last picked chip unless clearable', async () => {
    const onUpdate = vi.fn();
    const kept = mountGroup({ modelValue: 'basil', 'onUpdate:modelValue': onUpdate });
    await kept.findAll('.v-chip')[1]?.trigger('click');
    expect(onUpdate).not.toHaveBeenCalled();

    const cleared = mountGroup({
      modelValue: 'basil',
      clearable: true,
      'onUpdate:modelValue': onUpdate,
    });
    expect(cleared.findComponent(VChipGroup).props('mandatory')).toBe(false);
    await cleared.findAll('.v-chip')[1]?.trigger('click');
    expect(onUpdate).toHaveBeenLastCalledWith(undefined);
  });

  it('picks several with multiple, pressing each picked chip', async () => {
    const onUpdate = vi.fn();
    const wrapper = mountGroup({
      modelValue: ['basil'],
      multiple: true,
      'onUpdate:modelValue': onUpdate,
    });

    expect(wrapper.findAll('[aria-pressed="true"]').map((chip) => chip.text())).toEqual(['basil']);
    await wrapper.findAll('.v-chip')[0]?.trigger('click');

    expect(onUpdate).toHaveBeenLastCalledWith(['basil', 'tomato']);
  });

  it('wraps its chips with wrap', () => {
    expect(mountGroup({ wrap: true }).classes()).toContain('v-chip-group--column');
  });

  it('reads object options through keys', () => {
    const wrapper = mountGroup({
      options: STAGES,
      optionLabel: 'name',
      optionValue: 'id',
      optionColor: 'hue',
      optionIcon: 'icon',
      modelValue: 2,
    });
    const chips = wrapper.findAllComponents(VChip);

    expect(chipTexts(wrapper)).toEqual(['Sown', 'Growing', 'Harvested']);
    expect(chips.map((chip) => chip.props('value'))).toEqual([1, 2, 3]);
    expect(chips.map((chip) => chip.props('baseColor'))).toEqual(['info', 'success', undefined]);
    expect(chips.map((chip) => chip.props('prependIcon'))).toEqual([
      'mdi-seed-outline',
      'mdi-sprout',
      undefined,
    ]);
  });

  it('reads options through functions, and draws danger as Vuetify error', () => {
    const wrapper = mountGroup({
      options: STAGES,
      optionLabel: (stage: (typeof STAGES)[number]) => stage.name.toUpperCase(),
      optionValue: (stage: (typeof STAGES)[number]) => `stage-${stage.id}`,
      optionColor: () => 'danger',
      optionIcon: () => '',
    });
    const chips = wrapper.findAllComponents(VChip);

    expect(chipTexts(wrapper)).toEqual(['SOWN', 'GROWING', 'HARVESTED']);
    expect(chips.map((chip) => chip.props('value'))).toEqual(['stage-1', 'stage-2', 'stage-3']);
    expect(chips[0]?.props()).toMatchObject({
      color: 'error',
      baseColor: 'error',
      prependIcon: undefined,
    });
  });

  it('reads a value function for plain options too', () => {
    const wrapper = mountGroup({ optionValue: (plant: string) => plant.length });

    expect(wrapper.findAllComponents(VChip).map((chip) => chip.props('value'))).toEqual([6, 5, 6]);
  });

  it('reads nothing from a plain option through a key', () => {
    const wrapper = mountGroup({ optionColor: 'hue', optionIcon: 'icon' });

    expect(chipTexts(wrapper)).toEqual(PLANTS);
    expect(wrapper.findComponent(VChip).props()).toMatchObject({
      baseColor: undefined,
      prependIcon: undefined,
    });
  });

  it('fills the picked chips in primary with emphasize-selected', () => {
    const wrapper = mountGroup({ modelValue: 'basil', emphasizeSelected: true });
    const chips = wrapper.findAllComponents(VChip);

    expect(chips.map((chip) => chip.props('variant'))).toEqual(['tonal', 'flat', 'tonal']);
    expect(chips.map((chip) => chip.props('color'))).toEqual(['primary', 'primary', 'primary']);
  });

  it("keeps an option's own colour with emphasize-selected", () => {
    const wrapper = mountGroup({
      options: STAGES,
      optionValue: 'id',
      optionColor: 'hue',
      emphasizeSelected: true,
      modelValue: 1,
    });

    expect(wrapper.findComponent(VChip).props()).toMatchObject({ color: 'info', variant: 'flat' });
  });

  it('gives each chip an id from id-prefix', () => {
    const wrapper = mountGroup({ idPrefix: 'plant-' });

    expect(wrapper.findAll('.v-chip').map((chip) => chip.attributes('id'))).toEqual([
      'plant-tomato',
      'plant-basil',
      'plant-squash',
    ]);
    expect(mountGroup().find('.v-chip').attributes('id')).toBeUndefined();
  });

  it.each(['x-small', 'large'] as const)('makes its chips %s', (size) => {
    expect(mountGroup({ size }).findComponent(VChip).props('size')).toBe(size);
  });

  it('shows the option slot in place of each label, given the option and its index', () => {
    const wrapper = mountGroup(
      { options: STAGES },
      {
        slots: {
          option: ({ option, index }: { option: (typeof STAGES)[number]; index: number }) =>
            h('strong', `${index}:${option.name}`),
        },
      },
    );

    expect(wrapper.findAll('.v-chip strong').map((label) => label.text())).toEqual([
      '0:Sown',
      '1:Growing',
      '2:Harvested',
    ]);
  });

  it("keeps its look over the caller's attributes, and passes the rest to the group", () => {
    const wrapper = mountGroup(
      {},
      { attrs: { column: false, mandatory: false, 'aria-label': 'Plants', class: 'plot-tags' } },
    );

    expect(wrapper.findComponent(VChipGroup).props('mandatory')).toBe(true);
    expect(wrapper.attributes('aria-label')).toBe('Plants');
    expect(wrapper.classes()).toContain('plot-tags');
  });
});

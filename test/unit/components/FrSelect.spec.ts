import { flushPromises } from '@vue/test-utils';
import { type Component, h } from 'vue';
import { VSelect } from 'vuetify/components';
import { FrFieldGroup, FrSelect } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

type FrSelectExposed = { focus: () => void };

const plants = [
  { plantId: 1, friendlyName: 'Tomato', family: 'Nightshade', sold: false },
  { plantId: 2, friendlyName: 'Basil', family: 'Mint', sold: true },
];
const plantProps = { options: plants, optionLabel: 'friendlyName', optionValue: 'plantId' };

function mountSelect(
  props: Record<string, unknown> = {},
  options: { slots?: Record<string, unknown>; attrs?: Record<string, unknown> } = {},
) {
  return mountWithVuetify(FrSelect as unknown as Component, {
    props: { ...plantProps, ...props },
    slots: options.slots as never,
    attrs: options.attrs,
    attachTo: document.body,
  });
}

/** The menu opens in an overlay Vuetify moves to document.body, so it is read there */
async function open(wrapper: ReturnType<typeof mountSelect>) {
  wrapper.findComponent(VSelect).vm.menu = true;
  await flushPromises();
}

const rows = () => [...document.querySelectorAll('.v-overlay-container .v-list-item')];
const input = (wrapper: ReturnType<typeof mountSelect>) => wrapper.find('input:not([type=hidden])');

describe('FrSelect', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    document.body.innerHTML = '';
  });

  it('is an FrFieldGroup marked fr-select around exactly one VSelect', () => {
    const wrapper = mountSelect();

    expect(wrapper.findComponent(FrFieldGroup).exists()).toBe(true);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining([
        'fr-field-group',
        'field-group',
        'fr-select',
        'fr-field-group--field',
        'field-group--field',
      ]),
    );
    expect(wrapper.findAllComponents(VSelect)).toHaveLength(1);
  });

  it('puts its label above the field, naming the input, never inside it', () => {
    const wrapper = mountSelect({ label: 'Plant', id: 'plant' });
    const label = wrapper.find('label');

    expect(label.text()).toBe('Plant');
    expect(label.attributes('for')).toBe('plant');
    expect(label.attributes('id')).toBe('plant-label');
    expect(input(wrapper).attributes('id')).toBe('plant');
    expect(input(wrapper).attributes('role')).toBe('combobox');
    expect(wrapper.findComponent(VSelect).props('label')).toBeUndefined();
  });

  it('wraps the field itself in <id>-box when given an id', () => {
    const wrapper = mountSelect({ label: 'Plant', id: 'plant' });

    expect(wrapper.find('#plant-box input').exists()).toBe(true);
    expect(wrapper.find('#plant-box label').exists()).toBe(false);
  });

  it('opens its menu as <id>-menu, its list labelled by the label above the field', async () => {
    const wrapper = mountSelect({ label: 'Plant', id: 'plant' });

    await open(wrapper);
    const list = document.querySelector('#plant-menu .v-list');

    expect(list?.getAttribute('aria-labelledby')).toBe('plant-label');
    expect(list?.getAttribute('aria-label')).toBe('Plant');
  });

  it('points the combobox at its menu through aria-controls', async () => {
    const wrapper = mountSelect({ label: 'Plant', id: 'plant' });

    await open(wrapper);
    const menuId = input(wrapper).attributes('aria-controls');

    expect(menuId).toBe('plant-menu');
    expect(document.getElementById(menuId!)?.querySelector('.v-list')).not.toBeNull();
  });

  it.each([
    [{ placeholder: 'Pick one' }, 'Pick one'],
    [{}, 'Options'],
  ])('given %j, names its list %s without a label', async (props, name) => {
    const wrapper = mountSelect(props);

    await open(wrapper);

    expect(document.querySelector('.v-overlay-container .v-list')?.getAttribute('aria-label')).toBe(
      name,
    );
  });

  it.each([
    [undefined, 'compact'],
    ['small', 'compact'],
    ['large', 'comfortable'],
  ] as const)('with size %s, is solo, rounded and %s', (size, density) => {
    const field = mountSelect({ size }).findComponent(VSelect);

    expect(field.props()).toMatchObject({ variant: 'solo', rounded: 'lg', density });
  });

  it('keeps its look over a variant or density the caller passes', () => {
    const field = mountSelect({}, { attrs: { variant: 'outlined', density: 'default' } });

    expect(field.findComponent(VSelect).props()).toMatchObject({
      variant: 'solo',
      density: 'compact',
    });
  });

  it('puts class and style on the group and the other attributes on the field', () => {
    const wrapper = mountSelect(
      {},
      { attrs: { class: 'plant-field', style: 'margin: 4px', 'data-test': 'plant' } },
    );

    expect(wrapper.classes()).toContain('plant-field');
    expect(wrapper.attributes('style')).toContain('margin: 4px');
    expect(wrapper.find('.v-select').attributes('data-test')).toBe('plant');
  });

  it('holds the field at a width', () => {
    const wrapper = mountSelect({ width: 140 });

    expect((wrapper.element as HTMLElement).style.width).toBe('140px');
  });

  it('lists options through option-label and option-value', async () => {
    const wrapper = mountSelect({ modelValue: 2 });

    await open(wrapper);

    expect(rows().map((row) => row.textContent)).toEqual(['Tomato', 'Basil']);
    expect(wrapper.find('.v-select__selection').text()).toBe('Basil');
  });

  it('lists plain values', async () => {
    const wrapper = mountSelect({ options: ['Tomato', 'Basil'], modelValue: 'Basil' });

    await open(wrapper);

    expect(rows().map((row) => row.textContent)).toEqual(['Tomato', 'Basil']);
    expect(wrapper.find('.v-select__selection').text()).toBe('Basil');
  });

  it('reads labels through a function', async () => {
    const wrapper = mountSelect({
      optionLabel: (plant: (typeof plants)[number]) => `${plant.family}/${plant.friendlyName}`,
    });

    await open(wrapper);

    expect(rows().map((row) => row.textContent)).toEqual(['Nightshade/Tomato', 'Mint/Basil']);
  });

  it.each([
    ['keys', { optionDescription: 'family', optionDisabled: 'sold' }],
    [
      'functions',
      {
        optionDescription: (plant: (typeof plants)[number]) => plant.family,
        optionDisabled: (plant: (typeof plants)[number]) => plant.sold,
      },
    ],
  ])('reads descriptions and disabled options through %s', async (_, props) => {
    const wrapper = mountSelect(props);

    await open(wrapper);
    const [tomato, basil] = rows() as [Element, Element];

    expect(tomato.querySelector('.v-list-item-subtitle')?.textContent).toBe('Nightshade');
    expect(basil.querySelector('.v-list-item-subtitle')?.textContent).toBe('Mint');
    expect(tomato.classList).not.toContain('v-list-item--disabled');
    expect(basil.classList).toContain('v-list-item--disabled');
  });

  it('reads nothing more from the options without a description or disabled reader', () => {
    // Vuetify's own default: each option's `props` key
    expect(mountSelect().findComponent(VSelect).props('itemProps')).toBe('props');
  });

  it('reports the chosen value through v-model', async () => {
    const wrapper = mountSelect();

    await open(wrapper);
    (rows()[1] as HTMLElement).click();

    expect(wrapper.emitted('update:modelValue')).toEqual([[2]]);
  });

  it('reports the whole option with return-object', async () => {
    const wrapper = mountSelect({ returnObject: true });

    await open(wrapper);
    (rows()[0] as HTMLElement).click();

    expect(wrapper.emitted('update:modelValue')).toEqual([[plants[0]]]);
  });

  it('shows chosen options as removable chips only with multiple, chips and removable-chips', () => {
    const field = (props: Record<string, unknown>) =>
      mountSelect({ modelValue: [1, 2], ...props }).findComponent(VSelect);

    expect(field({ chips: true, removableChips: true }).props()).toMatchObject({
      chips: false,
      closableChips: false,
    });
    expect(field({ multiple: true, chips: true }).props()).toMatchObject({
      chips: true,
      closableChips: false,
    });
    const both = mountSelect({
      modelValue: [1, 2],
      multiple: true,
      chips: true,
      removableChips: true,
    });
    expect(both.findAll('.v-chip')).toHaveLength(2);
    expect(both.findAll('.v-chip__close')).toHaveLength(2);
  });

  it('puts the option slot in a row of its own, with the caller option, and selects it', async () => {
    const wrapper = mountSelect(
      {},
      {
        slots: {
          option: ({ option, index }: { option: (typeof plants)[number]; index: number }) =>
            h('strong', `${index}: ${option.friendlyName}`),
        },
      },
    );

    await open(wrapper);
    const [tomato] = rows() as [Element];

    expect(tomato.getAttribute('role')).toBe('option');
    expect(tomato.querySelector('strong')?.textContent).toBe('0: Tomato');
    (tomato as HTMLElement).click();
    expect(wrapper.emitted('update:modelValue')).toEqual([[1]]);
  });

  it('shows the selection slot in the field, with the caller option', () => {
    const wrapper = mountSelect(
      { modelValue: 2 },
      {
        slots: {
          selection: ({ option }: { option: (typeof plants)[number] }) => h('em', option.family),
        },
      },
    );

    expect(wrapper.find('.v-select__selection em').text()).toBe('Mint');
  });

  it('says what empty-text says when there are no options', async () => {
    const wrapper = mountSelect({ options: [], emptyText: 'No plants yet' });

    await open(wrapper);

    expect(rows().map((row) => row.textContent)).toEqual(['No plants yet']);
  });

  it("keeps Vuetify's own message without empty-text", async () => {
    const wrapper = mountSelect({ options: [] });

    await open(wrapper);

    expect(rows().map((row) => row.textContent)).toEqual(['No data available']);
  });

  it('shows the placeholder, hint, icon and loading bar', () => {
    const wrapper = mountSelect({
      placeholder: 'Pick one',
      hint: 'From the seed list',
      persistentHint: true,
      icon: 'mdi-sprout',
      loading: true,
    });

    expect(input(wrapper).attributes('placeholder')).toBe('Pick one');
    expect(wrapper.find('.v-messages').text()).toBe('From the seed list');
    expect(wrapper.find('.v-field__prepend-inner .mdi-sprout').exists()).toBe(true);
    expect(wrapper.find('.v-progress-linear').exists()).toBe(true);
  });

  it('disables or locks the field', () => {
    expect(mountSelect({ disabled: true }).find('.v-input--disabled').exists()).toBe(true);
    expect(mountSelect({ readonly: true }).find('.v-input--readonly').exists()).toBe(true);
  });

  it('shows an error message under the field and marks it invalid', () => {
    const wrapper = mountSelect({ error: 'Sold out' });

    expect(wrapper.find('.v-messages').text()).toBe('Sold out');
    expect(input(wrapper).attributes('aria-invalid')).toBe('true');
  });

  it('marks the field invalid without a message', () => {
    const wrapper = mountSelect({ invalid: true });

    expect(wrapper.find('.v-input--error').exists()).toBe(true);
    expect(input(wrapper).attributes('aria-invalid')).toBe('true');
  });

  it('checks required, then the given rules', async () => {
    const wrapper = mountSelect({
      label: 'Plant',
      required: true,
      rules: [(value: number) => value !== 2 || 'Basil is sold out'],
    });

    expect(wrapper.find('label').text()).toContain('*');
    expect(input(wrapper).attributes('aria-required')).toBe('true');
    expect(await wrapper.findComponent(VSelect).vm.validate()).toEqual(['This field is required']);
    await wrapper.setProps({ modelValue: 2 });
    expect(await wrapper.findComponent(VSelect).vm.validate()).toEqual(['Basil is sold out']);
  });

  it('clears to null with a clear button named from the label', async () => {
    const wrapper = mountSelect({ label: 'Plant', modelValue: 1, clearable: true });
    const clear = wrapper.find('.v-field__clearable .v-icon');

    expect(clear.attributes('aria-label')).toBe('Clear Plant');
    await clear.trigger('click');
    await flushPromises();

    expect(wrapper.emitted('update:modelValue')).toEqual([[null]]);
  });

  it('exposes focus, which moves focus into the field', () => {
    const wrapper = mountSelect();

    (wrapper.vm as unknown as FrSelectExposed).focus();

    expect(document.activeElement).toBe(input(wrapper).element);
  });
});

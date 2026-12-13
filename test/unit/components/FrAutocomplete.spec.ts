import { flushPromises } from '@vue/test-utils';
import { type Component, h, toRaw } from 'vue';
import { VAutocomplete, VCombobox } from 'vuetify/components';
import { FrAutocomplete, FrFieldGroup } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

// jsdom has no IntersectionObserver, and Vuetify checks for one as it loads, so this stands in
// before the imports run. `seen` reports the latest observed element's intersection
const intersections = vi.hoisted(() => {
  const state: { seen: (isIntersecting: boolean) => void } = { seen: () => undefined };
  globalThis.IntersectionObserver = class {
    constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
      state.seen = (isIntersecting) => callback([{ isIntersecting }]);
    }
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver;
  return state;
});

type FrAutocompleteExposed = { focus: () => void };
type Plant = { plantId: number; friendlyName: string; family?: string };

const plants: Plant[] = [
  { plantId: 1, friendlyName: 'Tomato', family: 'Nightshade' },
  { plantId: 2, friendlyName: 'Basil', family: 'Mint' },
  { plantId: 3, friendlyName: 'Pepper', family: 'Nightshade' },
  { plantId: 4, friendlyName: 'Garlic' },
];
const plantProps = { options: plants, optionLabel: 'friendlyName', optionValue: 'plantId' };

function mountField(
  props: Record<string, unknown> = {},
  options: { slots?: Record<string, unknown>; attrs?: Record<string, unknown> } = {},
) {
  return mountWithVuetify(FrAutocomplete as unknown as Component, {
    props: { ...plantProps, ...props },
    slots: options.slots as never,
    attrs: options.attrs,
    attachTo: document.body,
  });
}

/** What the tests read of the Vuetify field: VAutocomplete, or VCombobox with allow-custom */
interface FieldWrapper {
  props(): Record<string, unknown>;
  props(key: string): unknown;
  vm: unknown;
}

const field = (wrapper: ReturnType<typeof mountField>): FieldWrapper => {
  const combobox = wrapper.findComponent(VCombobox);
  return (combobox.exists() ? combobox : wrapper.findComponent(VAutocomplete)) as FieldWrapper;
};

/** The menu opens in an overlay Vuetify moves to document.body, so it is read there */
async function open(wrapper: ReturnType<typeof mountField>, text?: string) {
  // Vuetify filters only what is typed while the field has focus, and opens the menu for it
  if (text !== undefined) {
    await input(wrapper).trigger('focus');
    await input(wrapper).setValue(text);
  } else {
    (field(wrapper).vm as unknown as { menu: boolean }).menu = true;
  }
  await flushPromises();
}

const input = (wrapper: ReturnType<typeof mountField>) => wrapper.find('input:not([type=hidden])');
const rows = () =>
  [
    ...document.querySelectorAll(
      '.v-overlay-container .v-list-item, .v-overlay-container .v-list-subheader',
    ),
  ].map((row) => row.textContent?.trim());
const options = () => [...document.querySelectorAll('.v-overlay-container .v-list-item')];

describe('FrAutocomplete', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    document.body.innerHTML = '';
  });

  it('is an FrFieldGroup marked fr-autocomplete around exactly one VAutocomplete', () => {
    const wrapper = mountField();

    expect(wrapper.findComponent(FrFieldGroup).exists()).toBe(true);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining([
        'fr-field-group',
        'field-group',
        'fr-autocomplete',
        'fr-field-group--field',
        'field-group--field',
      ]),
    );
    expect(wrapper.findAllComponents(VAutocomplete)).toHaveLength(1);
    expect(wrapper.findComponent(VCombobox).exists()).toBe(false);
  });

  it('puts its label above the field, naming the input, never inside it', () => {
    const wrapper = mountField({ label: 'Plant', id: 'plant' });
    const label = wrapper.find('label');

    expect(label.attributes('for')).toBe('plant');
    expect(label.attributes('id')).toBe('plant-label');
    expect(input(wrapper).attributes('id')).toBe('plant');
    expect(field(wrapper).props('label')).toBeUndefined();
    expect(wrapper.find('#plant-box input').exists()).toBe(true);
  });

  it('opens its menu as <id>-menu, its list labelled by the label above the field', async () => {
    const wrapper = mountField({ label: 'Plant', id: 'plant' });

    await open(wrapper);
    const list = document.querySelector('#plant-menu .v-list');

    expect(list?.getAttribute('aria-labelledby')).toBe('plant-label');
    expect(list?.getAttribute('aria-label')).toBe('Plant');
  });

  it.each([false, true])(
    'with allowCustom %s, points the combobox at its menu through aria-controls',
    async (allowCustom) => {
      const wrapper = mountField({ label: 'Plant', id: 'plant', allowCustom });

      await open(wrapper);
      const menuId = input(wrapper).attributes('aria-controls');

      expect(menuId).toBe('plant-menu');
      expect(document.getElementById(menuId!)?.querySelector('.v-list')).not.toBeNull();
    },
  );

  it.each([
    [{ placeholder: 'Type a plant' }, 'Type a plant'],
    [{}, 'Options'],
  ])('given %j, names its list %s without a label', async (props, name) => {
    await open(mountField(props));

    expect(document.querySelector('.v-overlay-container .v-list')?.getAttribute('aria-label')).toBe(
      name,
    );
  });

  it.each([
    [undefined, 'compact'],
    ['large', 'comfortable'],
  ] as const)(
    'with size %s, is solo, rounded and %s, whatever the caller passes',
    (size, density) => {
      const wrapper = mountField({ size }, { attrs: { variant: 'outlined', density: 'default' } });

      expect(field(wrapper).props()).toMatchObject({ variant: 'solo', rounded: 'lg', density });
    },
  );

  it('puts class and style on the group and the other attributes on the field', () => {
    const wrapper = mountField(
      { width: '12rem' },
      { attrs: { class: 'plant-field', 'data-test': 'plant' } },
    );

    expect(wrapper.classes()).toContain('plant-field');
    expect((wrapper.element as HTMLElement).style.width).toBe('12rem');
    expect(wrapper.find('.v-autocomplete').attributes('data-test')).toBe('plant');
  });

  it('narrows the options to those whose label contains the typed text', async () => {
    const wrapper = mountField();

    await open(wrapper, 'pe');

    expect(rows()).toEqual(['Pepper']);
  });

  it('reads labels through a function', async () => {
    await open(mountField({ optionLabel: (plant: Plant) => plant.friendlyName.toUpperCase() }));

    expect(rows()).toEqual(['TOMATO', 'BASIL', 'PEPPER', 'GARLIC']);
  });

  it('shows each description under its label, and typing searches it', async () => {
    const wrapper = mountField({ optionDescription: 'family' });

    await open(wrapper, 'mint');

    expect(options()).toHaveLength(1);
    expect(options()[0]?.querySelector('.v-list-item-title')?.textContent).toBe('Basil');
    expect(options()[0]?.querySelector('.v-list-item-subtitle')?.textContent).toBe('Mint');
  });

  it('greys out options through option-disabled', async () => {
    await open(mountField({ optionDisabled: (plant: Plant) => plant.plantId === 2 }));

    expect(options().map((row) => row.classList.contains('v-list-item--disabled'))).toEqual([
      false,
      true,
      false,
      false,
    ]);
  });

  it('heads each section, in first-seen order, with unsectioned options unheaded', async () => {
    await open(mountField({ optionGroup: 'family' }));

    expect(rows()).toEqual(['Nightshade', 'Tomato', 'Pepper', 'Mint', 'Basil', 'Garlic']);
  });

  it('shows a section only while one of its options matches', async () => {
    const wrapper = mountField({ optionGroup: 'family' });

    await open(wrapper, 'ba');

    expect(rows()).toEqual(['Mint', 'Basil']);
  });

  it('never hands a section heading to the label, description or disabled functions', async () => {
    const seen: unknown[] = [];
    const read = (plant: Plant) => (seen.push(plant), plant.friendlyName);

    await open(
      mountField({
        optionGroup: 'family',
        optionLabel: read,
        optionDescription: read,
        optionDisabled: (plant: Plant) => (seen.push(plant), false),
      }),
    );

    expect(seen.length).toBeGreaterThan(0);
    expect(seen.every((option) => plants.includes(toRaw(option) as Plant))).toBe(true);
    // Each option's title and its description are both its name here
    expect(rows()).toEqual([
      'Nightshade',
      'TomatoTomato',
      'PepperPepper',
      'Mint',
      'BasilBasil',
      'GarlicGarlic',
    ]);
  });

  it('matches through the given filter, with the typed text and the caller option', async () => {
    const filter = vi.fn((text: string, plant: Plant) =>
      plant.friendlyName.toLowerCase().startsWith(text),
    );
    const wrapper = mountField({ filter });

    await open(wrapper, 't');

    expect(rows()).toEqual(['Tomato']);
    expect(filter).toHaveBeenCalledWith('t', plants[0]);
  });

  it('emits search with the typed text', async () => {
    const wrapper = mountField();

    await input(wrapper).setValue('bas');

    expect(wrapper.emitted('search')).toContainEqual(['bas']);
  });

  it('reports the chosen value through v-model, or the whole option with return-object', async () => {
    const byValue = mountField();
    await open(byValue);
    (options()[1] as HTMLElement).click();
    expect(byValue.emitted('update:modelValue')).toEqual([[2]]);
    byValue.unmount();
    document.body.innerHTML = '';

    const byOption = mountField({ returnObject: true });
    await open(byOption);
    (options()[0] as HTMLElement).click();
    expect(byOption.emitted('update:modelValue')).toEqual([[plants[0]]]);
  });

  it('keeps typed text that matches no option with allow-custom', async () => {
    const wrapper = mountField({ options: ['Tomato', 'Basil'], allowCustom: true });

    expect(wrapper.findComponent(VCombobox).exists()).toBe(true);
    await input(wrapper).setValue('Okra');
    await input(wrapper).trigger('blur');
    await flushPromises();

    expect(wrapper.emitted('update:modelValue')).toContainEqual(['Okra']);
  });

  it('shows chosen options as removable chips only with multiple, chips and removable-chips', () => {
    expect(field(mountField({ chips: true, removableChips: true })).props()).toMatchObject({
      chips: false,
      closableChips: false,
    });
    const wrapper = mountField({
      modelValue: [1, 2],
      multiple: true,
      chips: true,
      removableChips: true,
    });

    expect(wrapper.findAll('.v-chip')).toHaveLength(2);
    expect(wrapper.findAll('.v-chip__close')).toHaveLength(2);
  });

  it('puts the option slot in a row of its own, with the caller option, and selects it', async () => {
    const wrapper = mountField(
      {},
      {
        slots: {
          option: ({ option, index }: { option: Plant; index: number }) =>
            h('strong', `${index}: ${option.friendlyName}`),
        },
      },
    );

    await open(wrapper);
    const [tomato] = options() as [Element];

    expect(tomato.getAttribute('role')).toBe('option');
    expect(tomato.querySelector('strong')?.textContent).toBe('0: Tomato');
    (tomato as HTMLElement).click();
    expect(wrapper.emitted('update:modelValue')).toEqual([[1]]);
  });

  it('says what empty-text says when nothing matches, or Vuetify’s own message', async () => {
    await open(mountField({ emptyText: 'No such plant' }), 'okra');
    expect(rows()).toEqual(['No such plant']);
    document.body.innerHTML = '';

    await open(mountField(), 'okra');
    expect(rows()).toEqual(['No data available']);
  });

  it('shows a spinner at the end of the menu with has-more, and emits load-more once seen', async () => {
    const wrapper = mountField({ hasMore: true });

    await open(wrapper);
    expect(document.querySelector('.v-overlay-container .v-progress-circular')).not.toBeNull();
    intersections.seen(false);
    expect(wrapper.emitted('loadMore')).toBeUndefined();
    intersections.seen(true);

    expect(wrapper.emitted('loadMore')).toHaveLength(1);
  });

  it('shows no spinner without has-more', async () => {
    await open(mountField());

    expect(document.querySelector('.v-overlay-container .v-progress-circular')).toBeNull();
  });

  it('shows the hint, icon and loading bar, and disables or locks the field', () => {
    const wrapper = mountField({
      hint: 'From the seed list',
      persistentHint: true,
      icon: 'mdi-sprout',
      loading: true,
    });

    expect(wrapper.find('.v-messages').text()).toBe('From the seed list');
    expect(wrapper.find('.v-field__prepend-inner .mdi-sprout').exists()).toBe(true);
    expect(wrapper.find('.v-progress-linear').exists()).toBe(true);
    expect(mountField({ disabled: true }).find('.v-input--disabled').exists()).toBe(true);
    expect(mountField({ readonly: true }).find('.v-input--readonly').exists()).toBe(true);
  });

  it('shows an error, or marks the field invalid without one', () => {
    const withError = mountField({ error: 'Not in stock' });

    expect(withError.find('.v-messages').text()).toBe('Not in stock');
    expect(input(withError).attributes('aria-invalid')).toBe('true');
    expect(input(mountField({ invalid: true })).attributes('aria-invalid')).toBe('true');
  });

  it('checks required, then the given rules', async () => {
    const wrapper = mountField({
      label: 'Plant',
      required: true,
      rules: [(value: number) => value !== 2 || 'Basil is sold out'],
    });
    const validate = () =>
      (field(wrapper).vm as unknown as { validate: () => Promise<string[]> }).validate();

    expect(wrapper.find('label').text()).toContain('*');
    expect(await validate()).toEqual(['This field is required']);
    await wrapper.setProps({ modelValue: 2 });
    expect(await validate()).toEqual(['Basil is sold out']);
  });

  it('clears to null with a clear button named from the label', async () => {
    const wrapper = mountField({ label: 'Plant', modelValue: 1, clearable: true });
    const clear = wrapper.find('.v-field__clearable .v-icon');

    expect(clear.attributes('aria-label')).toBe('Clear Plant');
    await clear.trigger('click');
    await flushPromises();

    expect(wrapper.emitted('update:modelValue')).toContainEqual([null]);
  });

  it('exposes focus, which moves focus into the field', () => {
    const wrapper = mountField();

    (wrapper.vm as unknown as FrAutocompleteExposed).focus();

    expect(document.activeElement).toBe(input(wrapper).element);
  });
});

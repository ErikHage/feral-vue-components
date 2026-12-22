import { flushPromises } from '@vue/test-utils';
import { h } from 'vue';
import { VTextField } from 'vuetify/components';
import { FrFieldGroup, FrTextField } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

type FrTextFieldExposed = { focus: () => void };

describe('FrTextField', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  const input = (wrapper: ReturnType<typeof mountWithVuetify>) => wrapper.find('input');

  it('is an FrFieldGroup marked fr-text-field around exactly one VTextField', () => {
    const wrapper = mountWithVuetify(FrTextField);

    expect(wrapper.findComponent(FrFieldGroup).exists()).toBe(true);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining([
        'fr-field-group',
        'field-group',
        'fr-text-field',
        'fr-field-group--field',
        'field-group--field',
      ]),
    );
    expect(wrapper.findAllComponents(VTextField)).toHaveLength(1);
  });

  it('puts its label above the field, pointing at the input, never inside it', () => {
    const wrapper = mountWithVuetify(FrTextField, { props: { label: 'Name', id: 'name' } });
    const label = wrapper.find('label');

    expect(label.text()).toBe('Name');
    expect(label.attributes('for')).toBe('name');
    expect(label.attributes('id')).toBe('name-label');
    expect(input(wrapper).attributes('id')).toBe('name');
    expect(wrapper.findComponent(VTextField).props('label')).toBeUndefined();
  });

  it('generates an id for the input when not given one, so the label still points at it', () => {
    const wrapper = mountWithVuetify(FrTextField, { props: { label: 'Name' } });
    const id = input(wrapper).attributes('id');

    expect(id).toBeTruthy();
    expect(wrapper.find('label').attributes('for')).toBe(id);
    expect(wrapper.find('[id$="-box"]').exists()).toBe(false);
  });

  it('wraps the field itself in <id>-box when given an id', () => {
    const wrapper = mountWithVuetify(FrTextField, { props: { label: 'Name', id: 'name' } });

    expect(wrapper.find('#name-box input').exists()).toBe(true);
    expect(wrapper.find('#name-box label').exists()).toBe(false);
  });

  it('passes the label icon, its colour and the description to the group', () => {
    const wrapper = mountWithVuetify(FrTextField, {
      props: {
        label: 'Name',
        id: 'name',
        labelIcon: 'mdi-tag',
        labelIconColor: 'danger',
        description: 'As it appears on the label',
      },
    });

    expect(wrapper.find('label .mdi-tag').classes()).toContain('text-error');
    expect(wrapper.find('#name-description').text()).toBe('As it appears on the label');
  });

  it.each([
    [undefined, 'compact'],
    ['small', 'compact'],
    ['large', 'comfortable'],
  ] as const)('with size %s, is solo, rounded and %s', (size, density) => {
    const field = mountWithVuetify(FrTextField, { props: { size } }).findComponent(VTextField);

    expect(field.props()).toMatchObject({ variant: 'solo', rounded: 'lg', density });
  });

  it('keeps its look over a variant or density the caller passes', () => {
    const field = mountWithVuetify(FrTextField, {
      attrs: { variant: 'outlined', density: 'default' },
    }).findComponent(VTextField);

    expect(field.props()).toMatchObject({ variant: 'solo', density: 'compact' });
  });

  it.each([
    [{}, undefined],
    [{ size: 'small' }, 'small'],
    [{ size: 'large' }, undefined],
    [{ labelSize: 'small' }, 'small'],
    [{ size: 'large', labelSize: 'small' }, 'small'],
  ] as const)('given %j, has a label of size %s', (props, labelSize) => {
    const wrapper = mountWithVuetify(FrTextField, { props: { label: 'Name', ...props } });

    expect(wrapper.findComponent(FrFieldGroup).props('size')).toBe(labelSize);
  });

  it('puts class and style on the group and the other attributes on the input', () => {
    const wrapper = mountWithVuetify(FrTextField, {
      attrs: { class: 'name-field', style: 'margin: 4px', 'data-test': 'name', maxlength: 5 },
    });

    expect(wrapper.classes()).toContain('name-field');
    expect(wrapper.attributes('style')).toContain('margin: 4px');
    expect(wrapper.attributes('data-test')).toBeUndefined();
    // VTextField itself keeps data-* on its root and hands the rest to the input
    expect(wrapper.find('.v-text-field').attributes('data-test')).toBe('name');
    expect(input(wrapper).attributes('maxlength')).toBe('5');
  });

  it.each([
    [320, '320px'],
    ['320', '320px'],
    ['12.5', '12.5px'],
    ['20rem', '20rem'],
  ])('holds the field at width %j as %s', (width, css) => {
    const wrapper = mountWithVuetify(FrTextField, {
      props: { width },
      attrs: { style: 'margin: 4px' },
    });
    const style = (wrapper.element as HTMLElement).style;

    expect(style.width).toBe(css);
    expect(style.flex).toBe('0 0 auto');
    expect(style.margin).toBe('4px');
  });

  it('points the input at its description, its messages and the host description', () => {
    const wrapper = mountWithVuetify(FrTextField, {
      props: { id: 'name', description: 'Help' },
      attrs: { 'aria-describedby': 'elsewhere' },
    });

    expect(input(wrapper).attributes('aria-describedby')).toBe(
      'name-description name-messages elsewhere',
    );
  });

  it('points the input at its messages alone, without a description', () => {
    const wrapper = mountWithVuetify(FrTextField, { props: { id: 'name' } });

    expect(input(wrapper).attributes('aria-describedby')).toBe('name-messages');
  });

  it('sets aria-invalid and aria-required only when they apply', () => {
    const plain = mountWithVuetify(FrTextField);

    expect(input(plain).attributes('aria-invalid')).toBeUndefined();
    expect(input(plain).attributes('aria-required')).toBeUndefined();
    expect(
      input(mountWithVuetify(FrTextField, { props: { required: true } })).attributes(
        'aria-required',
      ),
    ).toBe('true');
  });

  it('shows an error message under the field and marks it invalid', () => {
    const wrapper = mountWithVuetify(FrTextField, { props: { error: 'Taken' } });

    expect(wrapper.find('.v-messages').text()).toBe('Taken');
    expect(wrapper.find('.v-input--error').exists()).toBe(true);
    expect(input(wrapper).attributes('aria-invalid')).toBe('true');
  });

  it('marks the field invalid without a message', () => {
    const wrapper = mountWithVuetify(FrTextField, { props: { invalid: true } });

    expect(wrapper.find('.v-input--error').exists()).toBe(true);
    expect(wrapper.find('.v-messages').text()).toBe('');
    expect(input(wrapper).attributes('aria-invalid')).toBe('true');
  });

  it('says a required field is required once it is left empty, and marks it invalid', async () => {
    const wrapper = mountWithVuetify(FrTextField, {
      props: { label: 'Name', required: true, modelValue: 'Basil' },
    });

    expect(wrapper.find('label').text()).toContain('*');
    await input(wrapper).setValue('');
    await wrapper.setProps({ modelValue: '' });
    await flushPromises();

    expect(wrapper.find('.v-messages').text()).toBe('This field is required');
    expect(input(wrapper).attributes('aria-invalid')).toBe('true');
  });

  it('marks no asterisk on a required field without a label', () => {
    const wrapper = mountWithVuetify(FrTextField, { props: { required: true } });

    expect(wrapper.findComponent(FrFieldGroup).props('required')).toBe(false);
  });

  it('runs the given rules after the required one', async () => {
    const wrapper = mountWithVuetify(FrTextField, {
      props: {
        required: true,
        rules: [(value: string) => value.length <= 3 || 'Too long'],
        modelValue: 'Bas',
      },
    });
    const field = wrapper.findComponent(VTextField);

    expect(field.props('rules')).toHaveLength(2);
    await input(wrapper).setValue('Basil');
    await wrapper.setProps({ modelValue: 'Basil' });
    await flushPromises();

    expect(wrapper.find('.v-messages').text()).toBe('Too long');
  });

  it('reports what is typed through v-model, and null once cleared', async () => {
    const wrapper = mountWithVuetify(FrTextField, {
      props: { modelValue: 'Basil', clearable: true },
    });

    await input(wrapper).setValue('Tomato');
    await wrapper.find('.v-field__clearable .v-icon').trigger('click');

    expect(wrapper.emitted('update:modelValue')).toEqual([['Tomato'], [null]]);
  });

  it('names its clear button from the label above the field', () => {
    const wrapper = mountWithVuetify(FrTextField, {
      props: { label: 'Name', modelValue: 'Basil', clearable: true },
    });

    expect(wrapper.find('.v-field__clearable .v-icon').attributes('aria-label')).toBe('Clear Name');
  });

  it('shows the value, placeholder, hint, type and limits', () => {
    const wrapper = mountWithVuetify(FrTextField, {
      props: {
        modelValue: 4,
        type: 'number',
        min: 1,
        max: 9,
        placeholder: 'How many',
        hint: 'Whole plants',
        persistentHint: true,
      },
    });
    const element = input(wrapper).element as HTMLInputElement;

    expect(element.value).toBe('4');
    expect(element.type).toBe('number');
    expect(element.min).toBe('1');
    expect(element.max).toBe('9');
    expect(element.placeholder).toBe('How many');
    expect(wrapper.find('.v-messages').text()).toBe('Whole plants');
  });

  it('disables or locks the input', () => {
    expect(
      input(mountWithVuetify(FrTextField, { props: { disabled: true } })).attributes('disabled'),
    ).toBeDefined();
    expect(
      input(mountWithVuetify(FrTextField, { props: { readonly: true } })).attributes('readonly'),
    ).toBeDefined();
  });

  it('shows a prefix, a suffix and a start icon', () => {
    const wrapper = mountWithVuetify(FrTextField, {
      props: { prefix: '$', suffix: 'kg', icon: 'mdi-leaf' },
    });

    expect(wrapper.find('.fr-text-field__prefix').text()).toBe('$');
    expect(wrapper.find('.v-text-field__suffix').text()).toBe('kg');
    expect(wrapper.find('.v-field__prepend-inner .mdi-leaf').exists()).toBe(true);
  });

  it('draws no prefix without one, and the start icon as Vuetify does', () => {
    const wrapper = mountWithVuetify(FrTextField, { props: { icon: 'mdi-leaf' } });

    expect(wrapper.find('.fr-text-field__prefix').exists()).toBe(false);
    expect(wrapper.find('.v-field__prepend-inner .mdi-leaf').exists()).toBe(true);
  });

  it('draws a prefix with no start icon when given none', () => {
    const wrapper = mountWithVuetify(FrTextField, { props: { prefix: '$' } });

    expect(wrapper.find('.v-field__prepend-inner .v-icon').exists()).toBe(false);
  });

  it('draws the start slot in place of the start icon, before the prefix', () => {
    const wrapper = mountWithVuetify(FrTextField, {
      props: { icon: 'mdi-leaf', prefix: '$' },
      slots: { start: () => h('button', { class: 'pick' }, 'Pick') },
    });
    const start = wrapper.find('.v-field__prepend-inner');

    expect(start.find('.mdi-leaf').exists()).toBe(false);
    expect(start.element.firstElementChild!.className).toBe('pick');
    expect(start.find('.fr-text-field__prefix').text()).toBe('$');
  });

  it('emits end-icon-click when the end icon is clicked', async () => {
    const wrapper = mountWithVuetify(FrTextField, { props: { endIcon: 'mdi-eye' } });

    await wrapper.find('.v-field__append-inner .mdi-eye').trigger('click');

    expect(wrapper.emitted('endIconClick')).toHaveLength(1);
  });

  it('puts the action slot beside the input', () => {
    const wrapper = mountWithVuetify(FrTextField, {
      slots: { action: () => h('button', { class: 'remove' }, 'Remove') },
    });

    expect(wrapper.find('.v-input__append .remove').exists()).toBe(true);
  });

  it('draws no action area without the slot', () => {
    expect(mountWithVuetify(FrTextField).find('.v-input__append').exists()).toBe(false);
  });

  it('exposes focus, which moves focus into the input', () => {
    const wrapper = mountWithVuetify(FrTextField, { attachTo: document.body });

    (wrapper.vm as unknown as FrTextFieldExposed).focus();

    expect(document.activeElement).toBe(input(wrapper).element);
    wrapper.unmount();
  });
});

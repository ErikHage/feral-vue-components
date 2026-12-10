import { flushPromises, type VueWrapper } from '@vue/test-utils';
import { VColorPicker, VMenu, VTextField } from 'vuetify/components';
import { FrColorField, FrFieldGroup } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

/** The picker renders in an overlay Vuetify moves to document.body, so mount there and read it */
function mountField(props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) {
  return mountWithVuetify(FrColorField, {
    props: { id: 'hue', ...props },
    attrs,
    attachTo: document.body,
  });
}

const input = (wrapper: VueWrapper) => wrapper.find('input');
const swatch = (wrapper: VueWrapper) => wrapper.find('#hue-swatch');

async function typeIn(wrapper: VueWrapper, value: string) {
  await input(wrapper).setValue(value);
  await wrapper.setProps({ modelValue: value });
  await flushPromises();
}

describe('FrColorField', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    document.body.innerHTML = '';
  });

  it('is an FrFieldGroup marked fr-color-field around exactly one VTextField', () => {
    const wrapper = mountField({ label: 'Bed colour' });

    expect(wrapper.findComponent(FrFieldGroup).exists()).toBe(true);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['fr-field-group', 'field-group', 'fr-color-field']),
    );
    expect(wrapper.findAllComponents(VTextField)).toHaveLength(1);
    expect(wrapper.find('label').attributes('for')).toBe('hue');
    expect(input(wrapper).attributes('id')).toBe('hue');
  });

  it('has the feral field look, comfortable with size large', async () => {
    const wrapper = mountField({}, { variant: 'outlined', density: 'default' });
    const field = () => wrapper.findComponent(VTextField);

    expect(field().props()).toMatchObject({ variant: 'solo', density: 'compact', rounded: 'lg' });
    await wrapper.setProps({ size: 'large' });
    expect(field().props('density')).toBe('comfortable');
  });

  it('gives a small field a small label', () => {
    const wrapper = mountField({ label: 'Bed colour', size: 'small' });

    expect(wrapper.findComponent(FrFieldGroup).props('size')).toBe('small');
  });

  it('puts a swatch button at the start, named from the label, as <id>-swatch', () => {
    const wrapper = mountField({ label: 'Bed colour' });

    expect(swatch(wrapper).element.tagName).toBe('BUTTON');
    expect(swatch(wrapper).attributes()).toMatchObject({
      type: 'button',
      'aria-label': 'Pick Bed colour',
    });
    expect(wrapper.find('.v-field__prepend-inner #hue-swatch').exists()).toBe(true);
  });

  it('names the swatch for a colour without a label', () => {
    expect(swatch(mountField()).attributes('aria-label')).toBe('Pick a color');
  });

  it.each(['#3a7bd5', '#ABC'])('shows %s in the swatch', (color) => {
    const wrapper = mountField({ modelValue: color });

    expect((swatch(wrapper).element as HTMLElement).style.backgroundColor).not.toBe('');
    expect(swatch(wrapper).classes()).not.toContain('fr-color-field__swatch--empty');
  });

  it.each([undefined, null, '', '#12', 'blue', '#3a7bd5ff'])(
    'shows an empty swatch for %j',
    (color) => {
      const wrapper = mountField({ modelValue: color });

      expect((swatch(wrapper).element as HTMLElement).style.backgroundColor).toBe('');
      expect(swatch(wrapper).classes()).toContain('fr-color-field__swatch--empty');
    },
  );

  it('reports what is typed through v-model, as typed, and null once cleared', async () => {
    const wrapper = mountField({ modelValue: '#000000', clearable: true });

    await input(wrapper).setValue('#3A7BD5');
    await wrapper.find('.v-field__clearable .v-icon').trigger('click');

    expect(wrapper.emitted('update:modelValue')).toEqual([['#3A7BD5'], [null]]);
  });

  it('names its clear button from the label above the field', () => {
    const wrapper = mountField({ label: 'Bed colour', modelValue: '#abc', clearable: true });

    expect(wrapper.find('.v-field__clearable .v-icon').attributes('aria-label')).toBe(
      'Clear Bed colour',
    );
  });

  it('says so when the text is not a colour', async () => {
    const wrapper = mountField({ modelValue: '#abc' });

    await typeIn(wrapper, 'blue');

    expect(wrapper.find('.v-messages').text()).toBe('Enter a color such as #3a7bd5');
    expect(input(wrapper).attributes('aria-invalid')).toBe('true');
  });

  it.each(['#abc', '#3A7BD5', ''])('accepts %j', async (value) => {
    const wrapper = mountField({ modelValue: '#000' });

    await typeIn(wrapper, value);

    expect(wrapper.find('.v-messages').text()).toBe('');
  });

  it('passes null and undefined to required, and fails a value that is not text', () => {
    const [rule] = mountField().findComponent(VTextField).props('rules') as ((
      value: unknown,
    ) => true | string)[];

    expect([rule!(null), rule!(undefined), rule!(42)]).toEqual([
      true,
      true,
      'Enter a color such as #3a7bd5',
    ]);
  });

  it('says a required field is required once it is left empty', async () => {
    const wrapper = mountField({ label: 'Bed colour', required: true, modelValue: '#abc' });

    expect(wrapper.find('label').text()).toContain('*');
    await typeIn(wrapper, '');

    expect(wrapper.find('.v-messages').text()).toBe('This field is required');
  });

  it('runs the given rules after required and its own', async () => {
    const wrapper = mountField({
      required: true,
      rules: [(value: string) => value !== '#000000' || 'Too dark'],
      modelValue: '#abc',
    });

    expect(wrapper.findComponent(VTextField).props('rules')).toHaveLength(3);
    await typeIn(wrapper, '#000000');

    expect(wrapper.find('.v-messages').text()).toBe('Too dark');
  });

  it('shows an error message, or marks it invalid without one', async () => {
    const wrapper = mountField({ error: 'Already taken' });

    expect(wrapper.find('.v-messages').text()).toBe('Already taken');
    await wrapper.setProps({ error: undefined, invalid: true });
    expect(wrapper.findComponent(VTextField).props('error')).toBe(true);
  });

  it('shows the placeholder and hint', () => {
    const wrapper = mountField({
      placeholder: '#rrggbb',
      hint: 'Used on the map',
      persistentHint: true,
    });

    expect(input(wrapper).attributes('placeholder')).toBe('#rrggbb');
    expect(wrapper.find('.v-messages').text()).toBe('Used on the map');
  });

  it('opens the hex picker from the swatch, starting at the colour', async () => {
    const wrapper = mountField({ modelValue: '#3a7bd5' });

    await swatch(wrapper).trigger('click');
    await flushPromises();

    const picker = wrapper.findComponent(VColorPicker);
    expect(picker.props()).toMatchObject({ modelValue: '#3a7bd5', modes: ['hex'] });
    expect(swatch(wrapper).attributes('aria-expanded')).toBe('true');
  });

  it('starts the picker at black without a colour', async () => {
    const wrapper = mountField({ modelValue: 'blue' });

    await swatch(wrapper).trigger('click');
    await flushPromises();

    expect(wrapper.findComponent(VColorPicker).props('modelValue')).toBe('#000000');
  });

  it('reports a picked colour as #rrggbb in lower case, keeping the picker open', async () => {
    const wrapper = mountField();
    await swatch(wrapper).trigger('click');
    await flushPromises();
    const picker = wrapper.findComponent(VColorPicker);

    picker.vm.$emit('update:modelValue', '#3A7BD5FF');
    picker.vm.$emit('update:modelValue', { r: 1, g: 2, b: 3 });
    await flushPromises();

    expect(wrapper.emitted('update:modelValue')).toEqual([['#3a7bd5']]);
    expect(wrapper.findComponent(VMenu).props('modelValue')).toBe(true);
  });

  it.each([{ disabled: true }, { readonly: true }])('cannot open the picker when %j', (props) => {
    const wrapper = mountField(props);

    expect(swatch(wrapper).attributes('disabled')).toBeDefined();
    expect(wrapper.findComponent(VMenu).props('disabled')).toBe(true);
  });

  it('disables or locks the input', () => {
    expect(input(mountField({ disabled: true })).attributes('disabled')).toBeDefined();
    expect(input(mountField({ readonly: true })).attributes('readonly')).toBeDefined();
  });

  it('puts class and style on the group and the other attributes on the input', () => {
    const wrapper = mountField({}, { class: 'hue-field', style: 'margin: 4px', maxlength: 7 });

    expect(wrapper.classes()).toContain('hue-field');
    expect(wrapper.attributes('style')).toContain('margin: 4px');
    expect(input(wrapper).attributes('maxlength')).toBe('7');
    expect(input(wrapper).attributes('spellcheck')).toBe('false');
  });

  it('exposes focus, which moves focus into the input', () => {
    const wrapper = mountField();

    (wrapper.vm as unknown as { focus: () => void }).focus();

    expect(document.activeElement).toBe(input(wrapper).element);
  });
});

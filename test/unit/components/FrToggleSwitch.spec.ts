import { flushPromises } from '@vue/test-utils';
import { h } from 'vue';
import { VSwitch } from 'vuetify/components';
import { FrToggleSwitch } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrToggleSwitch', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  const input = (wrapper: ReturnType<typeof mountWithVuetify>) => wrapper.find('input');

  it('renders exactly one VSwitch, marked fr-toggle-switch', () => {
    const wrapper = mountWithVuetify(FrToggleSwitch);

    expect(wrapper.findAllComponents(VSwitch)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-switch', 'fr-toggle-switch', 'flex-grow-0']),
    );
  });

  it('is compact, primary and inset, with no space under it until a message shows', () => {
    const toggle = mountWithVuetify(FrToggleSwitch).findComponent(VSwitch);

    expect(toggle.props()).toMatchObject({
      density: 'compact',
      color: 'primary',
      inset: true,
      hideDetails: 'auto',
    });
  });

  it("keeps its look over the caller's attributes", () => {
    const toggle = mountWithVuetify(FrToggleSwitch, {
      attrs: { density: 'comfortable', color: 'error', inset: false, 'hide-details': true },
    }).findComponent(VSwitch);

    expect(toggle.props()).toMatchObject({
      density: 'compact',
      color: 'primary',
      inset: true,
      hideDetails: 'auto',
    });
  });

  it('shows the label prop without a label slot', () => {
    const wrapper = mountWithVuetify(FrToggleSwitch, { props: { label: 'Frost alerts' } });

    expect(wrapper.find('label').text()).toBe('Frost alerts');
  });

  it('shows the label slot in place of the label prop, inside the label element', () => {
    const wrapper = mountWithVuetify(FrToggleSwitch, {
      props: { label: 'Prop' },
      slots: { label: () => h('i', { class: 'lock' }) },
    });
    const label = wrapper.find('label');

    expect(label.find('.lock').exists()).toBe(true);
    expect(label.attributes('for')).toBe(input(wrapper).attributes('id'));
    expect(wrapper.text()).not.toContain('Prop');
  });

  it('switches through v-model', async () => {
    const onUpdate = vi.fn();
    const wrapper = mountWithVuetify(FrToggleSwitch, {
      props: { modelValue: false, 'onUpdate:modelValue': onUpdate },
    });

    await input(wrapper).setValue(true);
    expect(onUpdate).toHaveBeenLastCalledWith(true);

    await wrapper.setProps({ modelValue: true });
    await input(wrapper).setValue(false);
    expect(onUpdate).toHaveBeenLastCalledWith(false);
  });

  it('puts the id on the input and passes on disabled and readonly', () => {
    const wrapper = mountWithVuetify(FrToggleSwitch, {
      props: { id: 'frost', disabled: true, readonly: true },
    });

    expect(input(wrapper).attributes('id')).toBe('frost');
    expect(input(wrapper).attributes('disabled')).toBeDefined();
    expect(wrapper.findComponent(VSwitch).props('readonly')).toBe(true);
  });

  it('shows the description under the label, describing the input', () => {
    const wrapper = mountWithVuetify(FrToggleSwitch, {
      props: { label: 'Frost alerts', description: 'Sent at dusk' },
    });
    const describedBy = input(wrapper).attributes('aria-describedby');

    expect(wrapper.find('.v-messages').text()).toBe('Sent at dusk');
    expect(wrapper.find(`[id="${describedBy}"]`).text()).toBe('Sent at dusk');
  });

  it('takes no space for messages without a description or a message', () => {
    expect(mountWithVuetify(FrToggleSwitch).find('.v-input__details--hidden').exists()).toBe(true);
  });

  it('shows an error message in place of the description and marks the input invalid', () => {
    const wrapper = mountWithVuetify(FrToggleSwitch, {
      props: { description: 'Sent at dusk', error: 'Turn it on' },
    });

    expect(wrapper.find('.v-messages').text()).toBe('Turn it on');
    expect(wrapper.find('.v-input--error').exists()).toBe(true);
    expect(input(wrapper).attributes('aria-invalid')).toBe('true');
  });

  it('marks the switch invalid without a message', () => {
    const wrapper = mountWithVuetify(FrToggleSwitch, { props: { invalid: true } });

    expect(wrapper.find('.v-input--error').exists()).toBe(true);
    expect(input(wrapper).attributes('aria-invalid')).toBe('true');
  });

  it('sets aria-invalid and aria-required only when they apply', () => {
    const plain = mountWithVuetify(FrToggleSwitch);
    const required = mountWithVuetify(FrToggleSwitch, { props: { required: true } });

    expect(input(plain).attributes('aria-invalid')).toBeUndefined();
    expect(input(plain).attributes('aria-required')).toBeUndefined();
    expect(input(required).attributes('aria-required')).toBe('true');
  });

  it('says a required switch is required once it is turned off, and marks it invalid', async () => {
    const wrapper = mountWithVuetify(FrToggleSwitch, {
      props: { label: 'I agree', required: true, modelValue: true },
    });

    await input(wrapper).setValue(false);
    await wrapper.setProps({ modelValue: false });
    await flushPromises();

    expect(wrapper.find('.v-messages').text()).toBe('This field is required');
    expect(input(wrapper).attributes('aria-invalid')).toBe('true');
  });

  it('is marked small with size small, and rejects any other size', () => {
    const plain = mountWithVuetify(FrToggleSwitch);
    const small = mountWithVuetify(FrToggleSwitch, { props: { size: 'small' } });
    const validator = (
      plain.vm.$options.props as { size: { validator: (value: string) => boolean } }
    ).size.validator;

    expect(plain.classes()).not.toContain('fr-toggle-switch--small');
    expect(small.classes()).toContain('fr-toggle-switch--small');
    expect(validator('small')).toBe(true);
    expect(validator('large')).toBe(false);
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrToggleSwitch, {
      attrs: { class: 'plot-toggle', 'data-test': 'toggle' },
    });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-switch', 'fr-toggle-switch', 'plot-toggle']),
    );
    expect(wrapper.attributes('data-test')).toBe('toggle');
  });
});

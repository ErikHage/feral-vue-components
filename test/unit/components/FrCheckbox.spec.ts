import { flushPromises } from '@vue/test-utils';
import { h } from 'vue';
import { VCheckbox } from 'vuetify/components';
import { FrCheckbox } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrCheckbox', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  const input = (wrapper: ReturnType<typeof mountWithVuetify>) => wrapper.find('input');

  it('renders exactly one VCheckbox, marked fr-checkbox', () => {
    const wrapper = mountWithVuetify(FrCheckbox);

    expect(wrapper.findAllComponents(VCheckbox)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-checkbox', 'fr-checkbox']));
  });

  it('is compact and primary, with no space under it until a message shows', () => {
    const checkbox = mountWithVuetify(FrCheckbox).findComponent(VCheckbox);

    expect(checkbox.props('density')).toBe('compact');
    expect(checkbox.props('color')).toBe('primary');
    expect(checkbox.props('hideDetails')).toBe('auto');
  });

  it("keeps its look over the caller's attributes", () => {
    const checkbox = mountWithVuetify(FrCheckbox, {
      attrs: { density: 'comfortable', color: 'success', 'hide-details': true },
    }).findComponent(VCheckbox);

    expect(checkbox.props('density')).toBe('compact');
    expect(checkbox.props('color')).toBe('primary');
    expect(checkbox.props('hideDetails')).toBe('auto');
  });

  it('shows the label prop without a label slot', () => {
    const wrapper = mountWithVuetify(FrCheckbox, { props: { label: 'Climbing' } });

    expect(wrapper.find('label').text()).toBe('Climbing');
  });

  it('shows the label slot in place of the label prop, inside the label element', () => {
    const wrapper = mountWithVuetify(FrCheckbox, {
      props: { label: 'Prop' },
      slots: { label: () => h('a', { class: 'terms', href: '#terms' }, 'the terms') },
    });
    const label = wrapper.find('label');

    expect(label.find('.terms').text()).toBe('the terms');
    expect(label.attributes('for')).toBe(input(wrapper).attributes('id'));
    expect(wrapper.text()).not.toContain('Prop');
  });

  it('toggles through v-model', async () => {
    const onUpdate = vi.fn();
    const wrapper = mountWithVuetify(FrCheckbox, {
      props: { modelValue: false, label: 'Climbing', 'onUpdate:modelValue': onUpdate },
    });

    await input(wrapper).setValue(true);

    expect(onUpdate).toHaveBeenLastCalledWith(true);
  });

  it('adds its value to an array model, and takes it out again', async () => {
    const onUpdate = vi.fn();
    const wrapper = mountWithVuetify(FrCheckbox, {
      props: { modelValue: [1], value: 3, 'onUpdate:modelValue': onUpdate },
    });

    await input(wrapper).setValue(true);
    expect(onUpdate).toHaveBeenLastCalledWith([1, 3]);

    await wrapper.setProps({ modelValue: [1, 3] });
    await input(wrapper).setValue(false);
    expect(onUpdate).toHaveBeenLastCalledWith([1]);
  });

  it('puts the id on the input and passes on disabled, readonly and indeterminate', () => {
    const wrapper = mountWithVuetify(FrCheckbox, {
      props: { id: 'climbing', disabled: true, readonly: true, indeterminate: true },
    });
    const checkbox = wrapper.findComponent(VCheckbox);

    expect(input(wrapper).attributes('id')).toBe('climbing');
    expect(input(wrapper).attributes('disabled')).toBeDefined();
    expect(checkbox.props('readonly')).toBe(true);
    expect(checkbox.props('indeterminate')).toBe(true);
  });

  it('shows the description under the label, describing the input', () => {
    const wrapper = mountWithVuetify(FrCheckbox, {
      props: { label: 'Climbing', description: 'Needs a trellis' },
    });
    const describedBy = input(wrapper).attributes('aria-describedby');

    expect(wrapper.find('.v-messages').text()).toBe('Needs a trellis');
    expect(wrapper.find(`[id="${describedBy}"]`).text()).toBe('Needs a trellis');
  });

  it('takes no space for messages without a description or a message', () => {
    expect(mountWithVuetify(FrCheckbox).find('.v-input__details--hidden').exists()).toBe(true);
  });

  it('shows an error message in place of the description and marks the input invalid', () => {
    const wrapper = mountWithVuetify(FrCheckbox, {
      props: { description: 'Needs a trellis', error: 'Pick one' },
    });

    expect(wrapper.find('.v-messages').text()).toBe('Pick one');
    expect(wrapper.find('.v-input--error').exists()).toBe(true);
    expect(input(wrapper).attributes('aria-invalid')).toBe('true');
  });

  it('marks the checkbox invalid without a message', () => {
    const wrapper = mountWithVuetify(FrCheckbox, { props: { invalid: true } });

    expect(wrapper.find('.v-input--error').exists()).toBe(true);
    expect(input(wrapper).attributes('aria-invalid')).toBe('true');
  });

  it('sets aria-invalid and aria-required only when they apply', () => {
    const plain = mountWithVuetify(FrCheckbox);

    expect(input(plain).attributes('aria-invalid')).toBeUndefined();
    expect(input(plain).attributes('aria-required')).toBeUndefined();
    expect(
      input(mountWithVuetify(FrCheckbox, { props: { required: true } })).attributes(
        'aria-required',
      ),
    ).toBe('true');
  });

  it('says a required checkbox is required once it is unticked, and marks it invalid', async () => {
    const wrapper = mountWithVuetify(FrCheckbox, {
      props: { label: 'I agree', required: true, modelValue: true },
    });

    await input(wrapper).setValue(false);
    await wrapper.setProps({ modelValue: false });
    await flushPromises();

    expect(wrapper.find('.v-messages').text()).toBe('This field is required');
    expect(input(wrapper).attributes('aria-invalid')).toBe('true');
  });

  it('says a required array checkbox is required once its array is empty', async () => {
    const wrapper = mountWithVuetify(FrCheckbox, {
      props: { required: true, modelValue: [3], value: 3 },
    });

    await input(wrapper).setValue(false);
    await wrapper.setProps({ modelValue: [] });
    await flushPromises();

    expect(wrapper.find('.v-messages').text()).toBe('This field is required');
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrCheckbox, {
      attrs: { class: 'plot-check', 'data-test': 'check' },
    });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-checkbox', 'fr-checkbox', 'plot-check']),
    );
    expect(wrapper.attributes('data-test')).toBe('check');
  });
});

import { flushPromises } from '@vue/test-utils';
import { VTextarea } from 'vuetify/components';
import { FrFieldGroup, FrTextarea } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

type FrTextareaExposed = { focus: () => void };

describe('FrTextarea', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  const textarea = (wrapper: ReturnType<typeof mountWithVuetify>) => wrapper.find('textarea');

  it('is an FrFieldGroup marked fr-textarea around exactly one VTextarea', () => {
    const wrapper = mountWithVuetify(FrTextarea);

    expect(wrapper.findComponent(FrFieldGroup).exists()).toBe(true);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining([
        'fr-field-group',
        'field-group',
        'fr-textarea',
        'fr-field-group--field',
        'field-group--field',
      ]),
    );
    expect(wrapper.findAllComponents(VTextarea)).toHaveLength(1);
  });

  it('puts its label and description above the field, pointing at the textarea', () => {
    const wrapper = mountWithVuetify(FrTextarea, {
      props: { label: 'Notes', id: 'notes', description: 'Anything worth keeping' },
    });

    expect(wrapper.find('label').attributes('for')).toBe('notes');
    expect(textarea(wrapper).attributes('id')).toBe('notes');
    expect(wrapper.find('#notes-box textarea').exists()).toBe(true);
    expect(textarea(wrapper).attributes('aria-describedby')).toBe(
      'notes-description notes-messages',
    );
    expect(wrapper.findComponent(VTextarea).props('label')).toBeUndefined();
  });

  it.each([
    [undefined, 'compact'],
    ['small', 'compact'],
    ['large', 'comfortable'],
  ] as const)('with size %s, is solo, rounded and %s', (size, density) => {
    const field = mountWithVuetify(FrTextarea, { props: { size } }).findComponent(VTextarea);

    expect(field.props()).toMatchObject({ variant: 'solo', rounded: 'lg', density });
  });

  it('starts three rows tall, or as many as given, and grows when asked', () => {
    const plain = mountWithVuetify(FrTextarea).findComponent(VTextarea);
    const grown = mountWithVuetify(FrTextarea, {
      props: { rows: 5, autoGrow: true },
    }).findComponent(VTextarea);

    expect(plain.props()).toMatchObject({ rows: 3, autoGrow: false });
    expect(grown.props()).toMatchObject({ rows: 5, autoGrow: true });
  });

  it('puts class and style on the group and the other attributes on the textarea', () => {
    const wrapper = mountWithVuetify(FrTextarea, {
      attrs: { class: 'notes', style: 'margin: 4px', maxlength: 200 },
    });

    expect(wrapper.classes()).toContain('notes');
    expect(wrapper.attributes('style')).toContain('margin: 4px');
    expect(textarea(wrapper).attributes('maxlength')).toBe('200');
  });

  it('reports what is typed through v-model', async () => {
    const wrapper = mountWithVuetify(FrTextarea, { props: { modelValue: 'Sowed' } });

    expect((textarea(wrapper).element as HTMLTextAreaElement).value).toBe('Sowed');
    await textarea(wrapper).setValue('Watered');

    expect(wrapper.emitted('update:modelValue')).toEqual([['Watered']]);
  });

  it('shows the placeholder and the hint', () => {
    const wrapper = mountWithVuetify(FrTextarea, {
      props: { placeholder: 'What happened', hint: 'Kept with the day', persistentHint: true },
    });

    expect(textarea(wrapper).attributes('placeholder')).toBe('What happened');
    expect(wrapper.find('.v-messages').text()).toBe('Kept with the day');
  });

  it('shows an error message, or marks it invalid without one', () => {
    const message = mountWithVuetify(FrTextarea, { props: { error: 'Too long' } });
    const bare = mountWithVuetify(FrTextarea, { props: { invalid: true } });

    expect(message.find('.v-messages').text()).toBe('Too long');
    expect(textarea(message).attributes('aria-invalid')).toBe('true');
    expect(bare.find('.v-input--error').exists()).toBe(true);
    expect(textarea(bare).attributes('aria-invalid')).toBe('true');
  });

  it('says a required field is required once emptied, then runs the given rules', async () => {
    const wrapper = mountWithVuetify(FrTextarea, {
      props: {
        label: 'Notes',
        required: true,
        rules: [(value: string) => value.length <= 3 || 'Too long'],
        modelValue: 'Abc',
      },
    });

    expect(textarea(wrapper).attributes('aria-required')).toBe('true');
    await textarea(wrapper).setValue('');
    await wrapper.setProps({ modelValue: '' });
    await flushPromises();
    expect(wrapper.find('.v-messages').text()).toBe('This field is required');

    await textarea(wrapper).setValue('Abcd');
    await wrapper.setProps({ modelValue: 'Abcd' });
    await flushPromises();
    expect(wrapper.find('.v-messages').text()).toBe('Too long');
  });

  it('disables or locks the textarea', () => {
    expect(
      textarea(mountWithVuetify(FrTextarea, { props: { disabled: true } })).attributes('disabled'),
    ).toBeDefined();
    expect(
      textarea(mountWithVuetify(FrTextarea, { props: { readonly: true } })).attributes('readonly'),
    ).toBeDefined();
  });

  it('exposes focus, which moves focus into the textarea', () => {
    const wrapper = mountWithVuetify(FrTextarea, { attachTo: document.body });

    (wrapper.vm as unknown as FrTextareaExposed).focus();

    expect(document.activeElement).toBe(textarea(wrapper).element);
    wrapper.unmount();
  });
});

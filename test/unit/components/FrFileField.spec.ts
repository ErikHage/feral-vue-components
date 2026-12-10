import { flushPromises } from '@vue/test-utils';
import { VFileInput } from 'vuetify/components';
import { FrFieldGroup, FrFileField } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

type FrFileFieldExposed = { focus: () => void };

const seeds = new File(['tomato'], 'seeds.csv', { type: 'text/csv' });
const plan = new File(['bed 3'], 'plan.pdf', { type: 'application/pdf' });

const fileInput = (wrapper: ReturnType<typeof mountWithVuetify>) =>
  wrapper.find('input[type="file"]');

/** Picks files as the viewer would, through the native input */
async function choose(wrapper: ReturnType<typeof mountWithVuetify>, files: File[]) {
  const input = fileInput(wrapper);
  Object.defineProperty(input.element, 'files', { value: files, configurable: true });
  await input.trigger('change');
}

describe('FrFileField', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('is an FrFieldGroup marked fr-file-field around exactly one VFileInput', () => {
    const wrapper = mountWithVuetify(FrFileField);

    expect(wrapper.findComponent(FrFieldGroup).exists()).toBe(true);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining([
        'fr-field-group',
        'field-group',
        'fr-file-field',
        'fr-field-group--field',
        'field-group--field',
      ]),
    );
    expect(wrapper.findAllComponents(VFileInput)).toHaveLength(1);
  });

  it('puts its label above the field, pointing at the file input, never inside it', () => {
    const wrapper = mountWithVuetify(FrFileField, { props: { label: 'Seeds', id: 'seeds' } });
    const label = wrapper.find('label');

    expect(label.attributes('for')).toBe('seeds');
    expect(fileInput(wrapper).attributes('id')).toBe('seeds');
    expect(wrapper.findComponent(VFileInput).props('label')).toBeUndefined();
    expect(wrapper.find('#seeds-box input[type="file"]').exists()).toBe(true);
  });

  it.each([
    [undefined, 'compact'],
    ['small', 'compact'],
    ['large', 'comfortable'],
  ] as const)(
    'with size %s, is solo, rounded and %s, whatever the caller passes',
    (size, density) => {
      const field = mountWithVuetify(FrFileField, {
        props: { size },
        attrs: { variant: 'outlined', density: 'default' },
      }).findComponent(VFileInput);

      expect(field.props()).toMatchObject({ variant: 'solo', rounded: 'lg', density });
    },
  );

  it('draws its icon inside the field, with no icon outside it', () => {
    const wrapper = mountWithVuetify(FrFileField);

    expect(wrapper.find('.v-field__prepend-inner .mdi-paperclip').exists()).toBe(true);
    expect(wrapper.find('.v-input__prepend').exists()).toBe(false);
    expect(
      mountWithVuetify(FrFileField, { props: { icon: 'mdi-camera' } })
        .find('.v-field__prepend-inner .mdi-camera')
        .exists(),
    ).toBe(true);
  });

  it('puts class and style on the group and the other attributes on the file input', () => {
    const wrapper = mountWithVuetify(FrFileField, {
      props: { width: 200 },
      attrs: { class: 'seeds-field', capture: 'environment' },
    });

    expect(wrapper.classes()).toContain('seeds-field');
    expect((wrapper.element as HTMLElement).style.width).toBe('200px');
    expect(fileInput(wrapper).attributes('capture')).toBe('environment');
  });

  it.each([
    [{}, 'Choose a file'],
    [{ multiple: true }, 'Choose files'],
    [{ placeholder: 'Drop a CSV' }, 'Drop a CSV'],
  ])('given %j, says %s until a file is chosen', (props, prompt) => {
    const wrapper = mountWithVuetify(FrFileField, { props });

    expect(wrapper.find('input[type="text"]').attributes('placeholder')).toBe(prompt);
  });

  it('shows the chosen names in full on one line, with all of them on hover', () => {
    const long = new File(['x'], 'a-very-long-seed-catalogue-export-from-2026.csv');
    const wrapper = mountWithVuetify(FrFileField, {
      props: { modelValue: [long, plan], multiple: true },
    });
    const names = wrapper.find('.fr-file-field__names');

    expect(wrapper.find('input[type="text"]').exists()).toBe(false);
    expect(names.text()).toBe('a-very-long-seed-catalogue-export-from-2026.csv, plan.pdf');
    expect(names.attributes('title')).toBe(names.text());
  });

  it('shows each file size with show-size', () => {
    const wrapper = mountWithVuetify(FrFileField, { props: { modelValue: seeds, showSize: true } });

    expect(wrapper.find('.fr-file-field__names').text()).toBe('seeds.csv (6 B)');
  });

  it('reports the chosen file through v-model, or null once cleared', async () => {
    const wrapper = mountWithVuetify(FrFileField, { props: { label: 'Seeds' } });

    await choose(wrapper, [seeds]);
    await wrapper.setProps({ modelValue: seeds });
    const clear = wrapper.find('.v-field__clearable .v-icon');
    expect(clear.attributes('aria-label')).toBe('Clear Seeds');
    await clear.trigger('click');
    await flushPromises();

    expect(wrapper.emitted('update:modelValue')).toEqual([[seeds], [null]]);
  });

  it('reports an array with multiple, empty once cleared', async () => {
    const wrapper = mountWithVuetify(FrFileField, { props: { multiple: true } });

    await choose(wrapper, [seeds, plan]);
    await wrapper.setProps({ modelValue: [seeds, plan] });
    await wrapper.find('.v-field__clearable .v-icon').trigger('click');
    await flushPromises();

    expect(wrapper.emitted('update:modelValue')).toEqual([[[seeds, plan]], [[]]]);
  });

  it('offers the accepted types and lets several be chosen with multiple', () => {
    const input = fileInput(
      mountWithVuetify(FrFileField, { props: { accept: '.csv', multiple: true } }),
    );

    expect(input.attributes('accept')).toBe('.csv');
    expect(input.attributes('multiple')).toBeDefined();
  });

  it('has no clear button unless clearable, and none while read-only', () => {
    const clearButton = (props: Record<string, unknown>) =>
      mountWithVuetify(FrFileField, { props: { modelValue: seeds, ...props } })
        .find('.v-field__clearable')
        .exists();

    expect(clearButton({})).toBe(true);
    expect(clearButton({ clearable: false })).toBe(false);
    expect(clearButton({ readonly: true })).toBe(false);
  });

  it('disables or locks the file input', () => {
    expect(
      fileInput(mountWithVuetify(FrFileField, { props: { disabled: true } })).attributes(
        'disabled',
      ),
    ).toBeDefined();
    expect(
      fileInput(mountWithVuetify(FrFileField, { props: { readonly: true } })).attributes(
        'readonly',
      ),
    ).toBeDefined();
  });

  it('shows a hint, or an error that marks the field invalid', () => {
    const hinted = mountWithVuetify(FrFileField, {
      props: { hint: 'A CSV export', persistentHint: true },
    });
    const failed = mountWithVuetify(FrFileField, { props: { error: 'Not a CSV' } });

    expect(hinted.find('.v-messages').text()).toBe('A CSV export');
    expect(failed.find('.v-messages').text()).toBe('Not a CSV');
    expect(fileInput(failed).attributes('aria-invalid')).toBe('true');
    expect(
      fileInput(mountWithVuetify(FrFileField, { props: { invalid: true } })).attributes(
        'aria-invalid',
      ),
    ).toBe('true');
  });

  it('checks required, then the given rules, marking the input invalid', async () => {
    const wrapper = mountWithVuetify(FrFileField, {
      props: {
        label: 'Seeds',
        required: true,
        rules: [(file: File | null) => !file || file.name.endsWith('.csv') || 'CSV only'],
      },
    });
    const field = wrapper.findComponent(VFileInput);

    expect(wrapper.find('label').text()).toContain('*');
    expect(fileInput(wrapper).attributes('aria-required')).toBe('true');
    expect(await field.vm.validate()).toEqual(['This field is required']);
    expect(fileInput(wrapper).attributes('aria-invalid')).toBe('true');
    await wrapper.setProps({ modelValue: plan });
    expect(await field.vm.validate()).toEqual(['CSV only']);
  });

  it('gives rules an array of the files with multiple', async () => {
    const rule = vi.fn(() => true);
    const wrapper = mountWithVuetify(FrFileField, {
      props: { multiple: true, rules: [rule, 'Always fails'], modelValue: [seeds] },
    });

    expect(await wrapper.findComponent(VFileInput).vm.validate()).toEqual(['Always fails']);
    expect(rule).toHaveBeenCalledWith([seeds]);
  });

  it('exposes focus, which moves focus to the file input', () => {
    const wrapper = mountWithVuetify(FrFileField, { attachTo: document.body });

    (wrapper.vm as unknown as FrFileFieldExposed).focus();

    expect(document.activeElement).toBe(fileInput(wrapper).element);
    wrapper.unmount();
  });
});

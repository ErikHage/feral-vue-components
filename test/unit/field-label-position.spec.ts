import { type Component, defineComponent, h } from 'vue';
import {
  FrAutocomplete,
  FrColorField,
  FrDateField,
  FrDateRangeField,
  FrFieldDefaultsProvider,
  FrFileField,
  FrSegmentedControl,
  FrSelect,
  FrSlider,
  FrTextarea,
  FrTextField,
  FrTimeField,
  type FrLabelPosition,
} from '../../src';
import { FeralComponents } from '../../src/plugin';
import { mountWithVuetify } from './helpers/mount';

const fields: [string, Component][] = [
  ['FrTextField', FrTextField],
  ['FrTextarea', FrTextarea],
  ['FrSelect', FrSelect],
  ['FrAutocomplete', FrAutocomplete],
  ['FrColorField', FrColorField],
  ['FrFileField', FrFileField],
  ['FrDateRangeField', FrDateRangeField],
  ['FrDateField', FrDateField],
  ['FrTimeField', FrTimeField],
];

/** Mounts a field, within a provider when given its label position */
function mountField(
  field: Component,
  props: Record<string, unknown>,
  provided?: FrLabelPosition,
  plugin?: FrLabelPosition,
) {
  const render = () => h(field, { id: 'name', label: 'Name', ...props });
  return mountWithVuetify(
    defineComponent({
      render: () =>
        provided === undefined
          ? render()
          : h(FrFieldDefaultsProvider, { labelPosition: provided }, { default: render }),
    }),
    plugin === undefined
      ? {}
      : { global: { plugins: [[FeralComponents, { labelPosition: plugin }]] as never } },
  );
}

/** The label above the field, drawn by FrFieldGroup */
const labelAbove = (wrapper: ReturnType<typeof mountField>) =>
  wrapper.find('.fr-field-group > label');

/** Vuetify's label inside the field, the one pointing at the input */
const labelInside = (wrapper: ReturnType<typeof mountField>) =>
  wrapper.find('.v-field label.v-field-label:not(.v-field-label--floating)');

describe.each(fields)('%s label-position', (_, field) => {
  it('puts the label above the field by default', () => {
    const wrapper = mountField(field, {});

    expect(labelAbove(wrapper).text()).toBe('Name');
    expect(labelInside(wrapper).exists()).toBe(false);
  });

  it('puts the label inside the field with "inside", naming the input', () => {
    const wrapper = mountField(field, { labelPosition: 'inside' });

    expect(labelAbove(wrapper).exists()).toBe(false);
    expect(labelInside(wrapper).text()).toBe('Name');
    expect(labelInside(wrapper).attributes('for')).toBe('name');
    expect(wrapper.find('#name').exists()).toBe(true);
  });

  it('draws the label icon and required mark inside, the mark hidden', () => {
    const wrapper = mountField(field, {
      labelPosition: 'inside',
      labelIcon: 'mdi-tag',
      labelIconColor: 'danger',
      required: true,
    });
    const label = labelInside(wrapper);

    expect(label.find('.mdi-tag').classes()).toContain('text-error');
    expect(label.find('span[aria-hidden="true"]').text()).toBe('*');
    expect(label.text()).toContain('Name');
  });

  it('keeps the description above the field, describing the input', () => {
    const wrapper = mountField(field, { labelPosition: 'inside', description: 'As sold' });

    expect(wrapper.find('#name-description').text()).toBe('As sold');
    expect(wrapper.find('#name').attributes('aria-describedby')).toContain('name-description');
  });

  it('takes "inside" from an FrFieldDefaultsProvider', () => {
    const wrapper = mountField(field, {}, 'inside');

    expect(labelInside(wrapper).text()).toBe('Name');
    expect(labelAbove(wrapper).exists()).toBe(false);
  });

  it('keeps its own label-position over the provider', () => {
    const wrapper = mountField(field, { labelPosition: 'above' }, 'inside');

    expect(labelAbove(wrapper).text()).toBe('Name');
    expect(labelInside(wrapper).exists()).toBe(false);
  });
});

describe('field label-position', () => {
  it('draws no label inside a field without one', () => {
    const wrapper = mountWithVuetify(FrTextField, { props: { labelPosition: 'inside' } });

    expect(wrapper.find('.v-field label').exists()).toBe(false);
    expect(wrapper.find('.fr-field-group > label').exists()).toBe(false);
  });

  it.each([
    ['FrSelect', FrSelect],
    ['FrAutocomplete', FrAutocomplete],
  ] as const)('gives the %s inside label the id its list is named by', (_, field) => {
    const wrapper = mountField(field, { labelPosition: 'inside' });

    expect(labelInside(wrapper).attributes('id')).toBe('name-label');
  });

  it('draws no icon or mark inside when not given', () => {
    const wrapper = mountField(FrTextField, { labelPosition: 'inside' });

    expect(labelInside(wrapper).find('.v-icon').exists()).toBe(false);
    expect(labelInside(wrapper).find('span[aria-hidden="true"]').exists()).toBe(false);
  });

  it('names the clear button from the inside label', () => {
    const wrapper = mountField(FrTextField, {
      labelPosition: 'inside',
      modelValue: 'Basil',
      clearable: true,
    });

    expect(wrapper.find('.v-field__clearable .v-icon').attributes('aria-label')).toBe('Clear Name');
  });

  it('takes the app-wide default from the FeralComponents plugin', () => {
    const wrapper = mountField(FrTextField, {}, undefined, 'inside');

    expect(labelInside(wrapper).text()).toBe('Name');
  });

  it('lets a provider put labels back above under an app-wide "inside"', () => {
    const wrapper = mountField(FrTextField, {}, 'above', 'inside');

    expect(labelAbove(wrapper).text()).toBe('Name');
  });

  it('keeps the outer default under a provider that sets none', () => {
    const wrapper = mountWithVuetify(
      defineComponent({
        render: () =>
          h(
            FrFieldDefaultsProvider,
            { labelPosition: 'inside' },
            {
              default: () =>
                h(FrFieldDefaultsProvider, null, {
                  default: () => h(FrTextField, { id: 'name', label: 'Name' }),
                }),
            },
          ),
      }),
    );

    expect(labelInside(wrapper).text()).toBe('Name');
  });

  it('keeps the label above with no plugin option', () => {
    const wrapper = mountWithVuetify(FrTextField, {
      props: { id: 'name', label: 'Name' },
      global: { plugins: [FeralComponents] },
    });

    expect(wrapper.find('.fr-field-group > label').text()).toBe('Name');
  });

  it.each([
    ['FrSlider', FrSlider, {}],
    ['FrSegmentedControl', FrSegmentedControl, { options: ['a', 'b'] }],
  ] as const)('keeps the label above %s under an "inside" default', (_, field, props) => {
    const wrapper = mountField(field, props, 'inside');

    expect(labelAbove(wrapper).text()).toBe('Name');
  });
});

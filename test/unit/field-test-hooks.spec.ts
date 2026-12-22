import { type Component } from 'vue';
import {
  FrAutocomplete,
  FrCheckbox,
  FrColorField,
  FrDateField,
  FrDateRangeField,
  FrFileField,
  FrSelect,
  FrSlider,
  FrTextarea,
  FrTextField,
  FrTimeField,
  FrToggleSwitch,
} from '../../src';
import { mountWithVuetify } from './helpers/mount';

// The README lists these hooks as a contract for tests: they must not depend on Vuetify's classes
const fields: [string, Component][] = [
  ['FrTextField', FrTextField],
  ['FrTextarea', FrTextarea],
  ['FrSelect', FrSelect],
  ['FrAutocomplete', FrAutocomplete],
  ['FrColorField', FrColorField],
  ['FrFileField', FrFileField],
  ['FrDateField', FrDateField],
  ['FrDateRangeField', FrDateRangeField],
  ['FrTimeField', FrTimeField],
  ['FrSlider', FrSlider],
  ['FrCheckbox', FrCheckbox],
  ['FrToggleSwitch', FrToggleSwitch],
];

describe.each(fields)('%s test hooks', (_, field) => {
  it('marks the element around its input fr-field, once', () => {
    const wrapper = mountWithVuetify(field, {
      props: { id: 'name', label: 'Name' },
      attachTo: document.body,
    });
    const input = document.getElementById('name')!;

    expect(input.closest('.fr-field')).not.toBeNull();
    expect(wrapper.findAll('.fr-field')).toHaveLength(1);
    wrapper.unmount();
  });
});

describe.each(fields.slice(0, 9))('%s hint', (_, field) => {
  it("points the input's aria-describedby at the messages, which hold the hint", () => {
    const wrapper = mountWithVuetify(field, {
      props: { id: 'name', label: 'Name', hint: 'Your first name', persistentHint: true },
      attachTo: document.body,
    });
    const ids = document.getElementById('name')!.getAttribute('aria-describedby')!.split(' ');

    expect(ids).toContain('name-messages');
    expect(document.getElementById('name-messages')!.textContent).toBe('Your first name');
    wrapper.unmount();
  });
});

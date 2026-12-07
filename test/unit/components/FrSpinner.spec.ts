import { VProgressCircular } from 'vuetify/components';
import { FrSpinner } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrSpinner', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VProgressCircular, marked fr-spinner', () => {
    const wrapper = mountWithVuetify(FrSpinner);

    expect(wrapper.findAllComponents(VProgressCircular)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-progress-circular', 'fr-spinner']),
    );
  });

  it('spins, primary, as a progress bar named Loading with no value', () => {
    const wrapper = mountWithVuetify(FrSpinner);

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-progress-circular--indeterminate', 'text-primary']),
    );
    expect(wrapper.attributes('role')).toBe('progressbar');
    expect(wrapper.attributes('aria-label')).toBe('Loading');
    expect(wrapper.attributes('aria-valuenow')).toBeUndefined();
  });

  it('is named by its label', () => {
    const wrapper = mountWithVuetify(FrSpinner, { props: { label: 'Loading plants' } });

    expect(wrapper.attributes('aria-label')).toBe('Loading plants');
  });

  it('draws a 4px ring by default, and a 2px one when thin', () => {
    const plain = mountWithVuetify(FrSpinner);
    const thin = mountWithVuetify(FrSpinner, { props: { thin: true } });

    expect(plain.findComponent(VProgressCircular).props('width')).toBe(4);
    expect(thin.findComponent(VProgressCircular).props('width')).toBe(2);
  });

  it.each([
    [100, 'width: 100px'],
    ['100', 'width: 100px'],
  ] as const)('is %j pixels across', (size, css) => {
    const wrapper = mountWithVuetify(FrSpinner, { props: { size } });

    expect(wrapper.attributes('style')).toContain(css);
  });

  it.each(['small', 'large', 'x-large'] as const)("takes Vuetify's %s size", (size) => {
    const wrapper = mountWithVuetify(FrSpinner, { props: { size } });

    expect(wrapper.classes()).toContain(`v-progress-circular--size-${size}`);
  });

  it.each([
    ['success', 'text-success'],
    ['green', 'text-green'],
    ['danger', 'text-error'],
  ])('is drawn in %s', (color, className) => {
    const wrapper = mountWithVuetify(FrSpinner, { props: { color } });

    expect(wrapper.classes()).toContain(className);
  });

  it.each(['contrast', 'neutral'])('takes the text colour when %s', (color) => {
    const wrapper = mountWithVuetify(FrSpinner, { props: { color } });

    expect(wrapper.classes().filter((name) => name.startsWith('text-'))).toEqual([]);
  });

  it('keeps spinning whatever the caller passes', () => {
    const wrapper = mountWithVuetify(FrSpinner, {
      attrs: { indeterminate: false, 'model-value': 40, width: 10, 'aria-label': 'Busy' },
    });

    expect(wrapper.classes()).toContain('v-progress-circular--indeterminate');
    expect(wrapper.attributes('aria-valuenow')).toBeUndefined();
    expect(wrapper.attributes('aria-label')).toBe('Loading');
    expect(wrapper.findComponent(VProgressCircular).props('width')).toBe(4);
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrSpinner, {
      attrs: { class: 'mx-auto', 'data-test': 'loading' },
    });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-progress-circular', 'fr-spinner', 'mx-auto']),
    );
    expect(wrapper.attributes('data-test')).toBe('loading');
  });
});

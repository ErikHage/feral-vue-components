import { h } from 'vue';
import { VProgressLinear } from 'vuetify/components';
import { FrProgressBar } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrProgressBar', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VProgressLinear, marked fr-progress-bar', () => {
    const wrapper = mountWithVuetify(FrProgressBar);

    expect(wrapper.findAllComponents(VProgressLinear)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-progress-linear', 'fr-progress-bar']),
    );
  });

  it('fills to its value out of 100, and says so to assistive technology', () => {
    const wrapper = mountWithVuetify(FrProgressBar, { props: { value: 25, label: 'Upload' } });

    expect(wrapper.attributes()).toMatchObject({
      role: 'progressbar',
      'aria-label': 'Upload',
      'aria-valuemin': '0',
      'aria-valuemax': '100',
      'aria-valuenow': '25',
    });
    expect(wrapper.find('.v-progress-linear__determinate').attributes('style')).toContain(
      'width: 25%',
    );
  });

  it('moves without a value when indeterminate', () => {
    const wrapper = mountWithVuetify(FrProgressBar, { props: { indeterminate: true } });

    expect(wrapper.find('.v-progress-linear__indeterminate').exists()).toBe(true);
    expect(wrapper.attributes('aria-valuenow')).toBeUndefined();
  });

  it('is primary, 4px tall and rounded, unless told otherwise', () => {
    const bar = mountWithVuetify(FrProgressBar).findComponent(VProgressLinear);

    expect(bar.props()).toMatchObject({
      color: 'primary',
      height: 4,
      rounded: true,
      absolute: false,
      modelValue: 0,
    });
  });

  it('draws danger in the theme error colour', () => {
    const wrapper = mountWithVuetify(FrProgressBar, { props: { value: 40, color: 'danger' } });

    expect(wrapper.find('.v-progress-linear__determinate').classes()).toContain('bg-error');
  });

  it.each(['contrast', 'neutral'] as const)('takes the text colour as %s', (color) => {
    const bar = mountWithVuetify(FrProgressBar, { props: { color } }).findComponent(
      VProgressLinear,
    );

    expect(bar.props('color')).toBeUndefined();
  });

  it('rejects a colour that is not a tone, hue or contrast', () => {
    const validator = (
      FrProgressBar as unknown as { props: { color: { validator: (v: string) => boolean } } }
    ).props.color.validator;

    expect(validator('teal')).toBe(true);
    expect(validator('contrast')).toBe(true);
    expect(validator('error')).toBe(false);
  });

  it.each([12, '12'] as const)('takes a height in pixels, as %j', (height) => {
    const wrapper = mountWithVuetify(FrProgressBar, { props: { height } });

    expect(wrapper.attributes('style')).toContain('height: 12px');
  });

  it('rejects a height that is not pixels', () => {
    const validator = (
      FrProgressBar as unknown as { props: { height: { validator: (v: unknown) => boolean } } }
    ).props.height.validator;

    expect(validator(8)).toBe(true);
    expect(validator('8')).toBe(true);
    expect(validator('8rem')).toBe(false);
  });

  it.each(['top', 'bottom'] as const)('lies square along the %s edge when pinned', (pinned) => {
    const wrapper = mountWithVuetify(FrProgressBar, { props: { pinned } });

    expect(wrapper.findComponent(VProgressLinear).props()).toMatchObject({
      absolute: true,
      location: pinned,
      rounded: false,
    });
    expect(wrapper.classes()).toContain('v-progress-linear--absolute');
  });

  it('rejects any other edge', () => {
    const validator = (
      FrProgressBar as unknown as { props: { pinned: { validator: (v: string) => boolean } } }
    ).props.pinned.validator;

    expect(validator('left')).toBe(false);
  });

  it('shows its default slot over the bar on a pill', () => {
    const wrapper = mountWithVuetify(FrProgressBar, {
      props: { value: 40, height: 20 },
      slots: { default: () => h('strong', '40%') },
    });

    expect(wrapper.find('.v-progress-linear__content .fr-progress-bar__label strong').text()).toBe(
      '40%',
    );
  });

  it('draws no content layer without a slot', () => {
    const wrapper = mountWithVuetify(FrProgressBar, { props: { value: 40 } });

    expect(wrapper.find('.v-progress-linear__content').exists()).toBe(false);
  });

  it('binds the caller attributes before its own props, so its own win', () => {
    const wrapper = mountWithVuetify(FrProgressBar, {
      props: { value: 40 },
      attrs: { class: 'mb-2', 'data-test': 'harvest', rounded: false, absolute: true },
    });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-progress-bar', 'mb-2']));
    expect(wrapper.attributes('data-test')).toBe('harvest');
    expect(wrapper.findComponent(VProgressLinear).props()).toMatchObject({
      rounded: true,
      absolute: false,
    });
  });

  describe('with segments', () => {
    const segments = [
      { value: 3, color: 'success', label: 'Build' },
      { value: 0, color: 'danger', label: 'Skipped' },
      { value: 1, color: 'danger', label: 'Test' },
    ];

    it('shows each part with a value, as wide as its share, instead of a bar', () => {
      const wrapper = mountWithVuetify(FrProgressBar, { props: { segments } });

      expect(wrapper.findComponent(VProgressLinear).exists()).toBe(false);
      expect(wrapper.classes()).toEqual(['fr-progress-bar', 'fr-progress-bar--segments']);
      const parts = wrapper.findAll('.fr-progress-bar--segments > div');
      expect(parts.map((part) => part.attributes('style'))).toEqual([
        'flex-grow: 3;',
        'flex-grow: 1;',
      ]);
      expect(parts.map((part) => part.classes())).toEqual([['bg-success'], ['bg-error']]);
      expect(parts.map((part) => part.attributes('title'))).toEqual(['Build', 'Test']);
    });

    it('is named by its parts and their shares', () => {
      const wrapper = mountWithVuetify(FrProgressBar, {
        props: { segments: [...segments, { value: 4 }] },
      });

      expect(wrapper.attributes()).toMatchObject({
        role: 'img',
        'aria-label': 'Build 38%, Test 13%, 50%',
      });
    });

    it('is named by its label, when given', () => {
      const wrapper = mountWithVuetify(FrProgressBar, { props: { segments, label: 'Run' } });

      expect(wrapper.attributes('aria-label')).toBe('Run');
    });

    it('draws a neutral part, or one with no colour, in the surface variant', () => {
      const wrapper = mountWithVuetify(FrProgressBar, {
        props: {
          segments: [{ value: 1, color: 'neutral' }, { value: 1 }, { value: 1, color: 'teal' }],
        },
      });

      expect(
        wrapper.findAll('.fr-progress-bar--segments > div').map((part) => part.classes()),
      ).toEqual([['bg-surface-variant'], ['bg-surface-variant'], ['bg-teal']]);
    });

    it('is 4px tall and round-ended, or as tall as its height', async () => {
      const wrapper = mountWithVuetify(FrProgressBar, { props: { segments } });

      expect(wrapper.attributes('style')).toBe('height: 4px; border-radius: 2px;');
      await wrapper.setProps({ height: 10 });
      expect(wrapper.attributes('style')).toBe('height: 10px; border-radius: 5px;');
    });

    it('takes the caller attributes', () => {
      const wrapper = mountWithVuetify(FrProgressBar, {
        props: { segments },
        attrs: { id: 'phases', class: 'mt-2' },
      });

      expect(wrapper.attributes('id')).toBe('phases');
      expect(wrapper.classes()).toContain('mt-2');
    });
  });
});

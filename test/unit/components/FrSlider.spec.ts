import { VSlider } from 'vuetify/components';
import { FrFieldGroup, FrSlider } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrSlider', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  const thumb = (wrapper: ReturnType<typeof mountWithVuetify>) => wrapper.find('[role="slider"]');

  it('is an FrFieldGroup marked fr-slider around exactly one VSlider', () => {
    const wrapper = mountWithVuetify(FrSlider, { props: { label: 'Spacing', id: 'spacing' } });

    expect(wrapper.findComponent(FrFieldGroup).exists()).toBe(true);
    expect(wrapper.classes()).toContain('fr-slider');
    expect(wrapper.findAllComponents(VSlider)).toHaveLength(1);
    expect(wrapper.find('label').text()).toBe('Spacing');
    expect(wrapper.find('label').attributes('for')).toBe('spacing');
  });

  it('puts its label above the slider, not beside it, and names the thumb by it', () => {
    const wrapper = mountWithVuetify(FrSlider, { props: { label: 'Spacing' } });

    expect(wrapper.find('.v-slider__label').exists()).toBe(false);
    expect(thumb(wrapper).attributes('aria-label')).toBe('Spacing');
  });

  it('is compact, primary and hides its details, from 0 to 100 in steps of 1', () => {
    const slider = mountWithVuetify(FrSlider).findComponent(VSlider);

    expect(slider.props()).toMatchObject({
      density: 'compact',
      color: 'primary',
      hideDetails: true,
      min: 0,
      max: 100,
      step: 1,
      showTicks: false,
    });
  });

  it('holds its value between min and max, and says so to assistive technology', () => {
    const wrapper = mountWithVuetify(FrSlider, { props: { modelValue: 30, min: 10, max: 90 } });

    expect(thumb(wrapper).attributes()).toMatchObject({
      'aria-valuemin': '10',
      'aria-valuemax': '90',
      'aria-valuenow': '30',
    });
    expect(thumb(wrapper).attributes('aria-valuetext')).toBeUndefined();
  });

  it('reports a new value through v-model, in steps', async () => {
    const wrapper = mountWithVuetify(FrSlider, { props: { modelValue: 30, step: 5 } });

    await thumb(wrapper).trigger('keydown', { key: 'ArrowRight' });

    expect(wrapper.emitted('update:modelValue')).toEqual([[35]]);
  });

  it('reports the value once more with end, when let go', () => {
    const wrapper = mountWithVuetify(FrSlider, { props: { modelValue: 30 } });

    wrapper.findComponent(VSlider).vm.$emit('end', 40);

    expect(wrapper.emitted('end')).toEqual([[40]]);
  });

  it('marks ticks at the values given', () => {
    const wrapper = mountWithVuetify(FrSlider, { props: { ticks: [0, 50, 100] } });

    expect(wrapper.findComponent(VSlider).props('showTicks')).toBe('always');
    expect(wrapper.findAll('.v-slider-track__tick')).toHaveLength(3);
    expect(thumb(wrapper).attributes('aria-valuetext')).toBeUndefined();
  });

  it('shows labelled ticks under the track, and reads the value out by its label', async () => {
    const wrapper = mountWithVuetify(FrSlider, {
      props: {
        modelValue: 2,
        min: 1,
        max: 3,
        step: 0.5,
        ticks: { 1: 'One', 2: 'Two', 3: 'Three' },
      },
    });

    expect(wrapper.findAll('.v-slider-track__tick-label').map((tick) => tick.text())).toEqual([
      'One',
      'Two',
      'Three',
    ]);
    expect(thumb(wrapper).attributes('aria-valuetext')).toBe('Two');

    await wrapper.setProps({ modelValue: 1.5 });
    expect(thumb(wrapper).attributes('aria-valuetext')).toBe('1.5');
  });

  it('draws danger in the theme error colour', () => {
    const slider = mountWithVuetify(FrSlider, { props: { color: 'danger' } }).findComponent(
      VSlider,
    );

    expect(slider.props('color')).toBe('error');
  });

  it('rejects a colour that is not a tone or hue', () => {
    const validator = (
      FrSlider as unknown as { props: { color: { validator: (v: string) => boolean } } }
    ).props.color.validator;

    expect(validator('teal')).toBe(true);
    expect(validator('error')).toBe(false);
  });

  it('disables or locks the slider', () => {
    const disabled = mountWithVuetify(FrSlider, { props: { disabled: true } });
    const readonly = mountWithVuetify(FrSlider, { props: { readonly: true } });

    expect(thumb(disabled).attributes('tabindex')).toBe('-1');
    expect(thumb(readonly).attributes('aria-readonly')).toBe('true');
  });

  it('shows a description under the label, and holds a width', () => {
    const wrapper = mountWithVuetify(FrSlider, {
      props: { label: 'Spacing', description: 'In centimetres', width: 320 },
    });

    expect(wrapper.text()).toContain('In centimetres');
    expect(wrapper.attributes('style')).toContain('width: 320px');
  });

  it('puts class and style on the group and the other attributes on the slider', () => {
    const wrapper = mountWithVuetify(FrSlider, {
      attrs: { class: 'mb-2', style: 'margin-top: 4px;', 'data-test': 'spacing' },
    });

    expect(wrapper.classes()).toContain('mb-2');
    expect(wrapper.attributes('style')).toContain('margin-top: 4px');
    expect(wrapper.findComponent(VSlider).attributes('data-test')).toBe('spacing');
  });
});

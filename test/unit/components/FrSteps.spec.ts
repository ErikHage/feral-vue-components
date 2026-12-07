import { FrAvatar, FrIcon, FrProgressBar, FrSteps, FrText } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const wizard = [
  { value: 'plot', label: 'Plot', hint: 'Where it grows' },
  { value: 'crop', label: 'Crop', hint: 'What grows' },
  { value: 'dates', label: 'Dates', locked: true },
];

type Props = Record<string, unknown>;

function mountSteps(props: Props = {}) {
  return mountWithVuetify(FrSteps, { props: { steps: wizard, modelValue: 'crop', ...props } });
}

describe('FrSteps', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    warn.mockRestore();
  });

  function warned() {
    return warn.mock.calls.map((call: unknown[]) => String(call[0]));
  }

  it('is a list of step buttons in a row, with a connector between each two', () => {
    const wrapper = mountSteps();

    expect(wrapper.attributes('role')).toBe('list');
    expect(wrapper.classes()).toEqual(['fr-steps']);
    expect(wrapper.findAll('[role="listitem"]')).toHaveLength(3);
    expect(wrapper.findAll('button.fr-steps__step').map((step) => step.attributes('type'))).toEqual(
      ['button', 'button', 'button'],
    );
    const connectors = wrapper.findAll('.fr-steps__connector');
    expect(connectors).toHaveLength(2);
    expect(connectors.every((connector) => connector.attributes('aria-hidden') === 'true')).toBe(
      true,
    );
    expect(warned()).toEqual([]);
  });

  it('marks steps done, current and to come', () => {
    const wrapper = mountSteps();
    const steps = wrapper.findAll('.fr-steps__step');
    const markers = wrapper.findAllComponents(FrAvatar);

    expect(markers.map((marker) => marker.props('color'))).toEqual([
      'success',
      'primary',
      'neutral',
    ]);
    expect(markers.map((marker) => marker.props('size'))).toEqual([40, 40, 40]);
    expect(steps[0]?.findComponent(FrIcon).props('icon')).toBe('mdi-check-bold');
    expect(steps[1]?.find('.fr-steps__marker').text()).toBe('2');
    expect(steps[2]?.find('.fr-steps__marker').text()).toBe('3');
    expect(steps.map((step) => step.attributes('aria-current'))).toEqual([
      undefined,
      'step',
      undefined,
    ]);
    expect(
      steps.map((step) => step.find('.d-sr-only').exists() && step.find('.d-sr-only').text()),
    ).toEqual(['completed', false, 'not started']);
  });

  it('colours and weighs each label for its state', () => {
    const labels = mountSteps()
      .findAll('.fr-steps__text')
      .map((text) => text.findComponent(FrText));

    expect(labels.map((label) => label.props('color'))).toEqual(['success', 'primary', undefined]);
    expect(labels.map((label) => label.props('weight'))).toEqual(['medium', 'bold', 'medium']);
    expect(labels.map((label) => label.props('muted'))).toEqual([false, false, true]);
    expect(labels.map((label) => label.text())).toEqual(['Plot', 'Crop', 'Dates']);
  });

  it('fills the connectors after done steps', () => {
    const wrapper = mountSteps();
    const bars = wrapper.findAllComponents(FrProgressBar);

    expect(
      bars.map((bar) => [bar.props('value'), bar.props('color'), bar.props('height')]),
    ).toEqual([
      [100, 'success', 3],
      [0, 'grey', 3],
    ]);
    expect(
      wrapper
        .findAll('.fr-steps__connector')
        .map((connector) => connector.findComponent(FrIcon).props('color')),
    ).toEqual(['success', 'grey']);
  });

  it('marks every step to come when no step is current', () => {
    const wrapper = mountSteps({ modelValue: undefined });

    expect(wrapper.findAllComponents(FrAvatar).map((marker) => marker.props('color'))).toEqual([
      'neutral',
      'neutral',
      'neutral',
    ]);
    expect(wrapper.find('[aria-current]').exists()).toBe(false);
  });

  it('emits the picked step value', async () => {
    const wrapper = mountSteps();

    await wrapper.findAll('.fr-steps__step')[0]?.trigger('click');

    expect(wrapper.emitted('update:modelValue')).toEqual([['plot']]);
  });

  it('shows a description under each label, read through option-description', () => {
    const wrapper = mountSteps({ optionDescription: 'hint' });
    const texts = wrapper.findAll('.fr-steps__text');

    expect(texts[0]?.text()).toContain('Where it grows');
    expect(texts[2]?.findAllComponents(FrText)).toHaveLength(1);
    expect(mountSteps().text()).not.toContain('Where it grows');
  });

  it('stops a step being picked through option-disabled', () => {
    const steps = mountSteps({ optionDisabled: 'locked' }).findAll('.fr-steps__step');

    expect(steps.map((step) => step.attributes('disabled'))).toEqual([undefined, undefined, '']);
  });

  it('reads steps through functions', async () => {
    const wrapper = mountSteps({
      modelValue: 'CROP',
      optionLabel: (step: { label: string }) => step.label.toUpperCase(),
      optionValue: (step: { value: string }) => step.value.toUpperCase(),
      optionDescription: (step: { value: string }) => `About ${step.value}`,
      optionDisabled: (step: { value: string }) => step.value === 'plot',
      idPrefix: 'step-',
    });
    const steps = wrapper.findAll('.fr-steps__step');

    expect(steps[1]?.attributes('aria-current')).toBe('step');
    expect(steps[1]?.text()).toContain('CROP');
    expect(steps[1]?.text()).toContain('About crop');
    expect(steps[0]?.attributes('disabled')).toBe('');
    expect(steps.map((step) => step.attributes('id'))).toEqual([
      'step-PLOT',
      'step-CROP',
      'step-DATES',
    ]);
    await steps[2]?.trigger('click');
    expect(wrapper.emitted('update:modelValue')).toEqual([['DATES']]);
  });

  it('takes plain values as both label and value', () => {
    const wrapper = mountWithVuetify(FrSteps, {
      props: { steps: ['Order', 'Pack', 'Ship'], modelValue: 'Pack' },
    });

    expect(
      wrapper.findAll('.fr-steps__text').map((text) => text.findComponent(FrText).text()),
    ).toEqual(['Order', 'Pack', 'Ship']);
    expect(wrapper.find('[aria-current="step"]').text()).toContain('Pack');
  });

  it('only shows where things are when readonly', async () => {
    const wrapper = mountSteps({ readonly: true, optionDisabled: 'locked' });
    const steps = wrapper.findAll('.fr-steps__step');

    expect(wrapper.find('button').exists()).toBe(false);
    expect(steps.map((step) => step.element.tagName)).toEqual(['DIV', 'DIV', 'DIV']);
    expect(steps[0]?.classes()).toContain('fr-steps__step--readonly');
    expect(steps[0]?.attributes('type')).toBeUndefined();
    expect(steps[2]?.attributes('disabled')).toBeUndefined();
    await steps[0]?.trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('stacks the steps in a column, with a line between each two, when vertical', () => {
    const wrapper = mountSteps({ orientation: 'vertical' });
    const lines = wrapper.findAll('.fr-steps__line');

    expect(wrapper.classes()).toContain('fr-steps--vertical');
    expect(lines.map((line) => line.classes().includes('fr-steps__line--done'))).toEqual([
      true,
      false,
    ]);
    expect(wrapper.findComponent(FrProgressBar).exists()).toBe(false);
  });

  it('warns of an orientation that is not horizontal or vertical', () => {
    mountSteps({ orientation: 'diagonal' });

    expect(warned().some((message: string) => message.includes('"orientation"'))).toBe(true);
  });

  it('gives no step an id without id-prefix, and passes attributes to the list', () => {
    const wrapper = mountWithVuetify(FrSteps, {
      props: { steps: wizard, modelValue: 'plot' },
      attrs: { 'aria-label': 'New planting' },
    });

    expect(wrapper.find('[id]').exists()).toBe(false);
    expect(wrapper.attributes('aria-label')).toBe('New planting');
    expect(
      mountSteps({ idPrefix: 'wizard-' })
        .findAll('.fr-steps__step')
        .map((step) => step.attributes('id')),
    ).toEqual(['wizard-plot', 'wizard-crop', 'wizard-dates']);
  });
});

import { h } from 'vue';
import { VBtn, VBtnToggle } from 'vuetify/components';
import { FrFieldGroup, FrSegmentedControl } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const ranges = [
  { key: 'day', title: 'Day', locked: false },
  { key: 'week', title: 'Week', locked: false },
  { key: 'month', title: 'Month', locked: true },
];

function mountControl(props: Record<string, unknown> = {}, options: object = {}) {
  return mountWithVuetify(FrSegmentedControl, {
    props: { options: ['Day', 'Week', 'Month'], ...props },
    ...options,
  });
}

describe('FrSegmentedControl', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  const buttons = (wrapper: ReturnType<typeof mountControl>) => wrapper.findAll('button');

  it('is an FrFieldGroup marked fr-segmented-control around one VBtnToggle, a button an option', () => {
    const wrapper = mountControl({ label: 'Range' });

    expect(wrapper.findComponent(FrFieldGroup).exists()).toBe(true);
    expect(wrapper.classes()).toContain('fr-segmented-control');
    expect(wrapper.findAllComponents(VBtnToggle)).toHaveLength(1);
    expect(buttons(wrapper).map((button) => button.text())).toEqual(['Day', 'Week', 'Month']);
  });

  it('is a group named by its label and described by its description', () => {
    const wrapper = mountControl({ label: 'Range', description: 'Of the chart' });
    const group = wrapper.find('[role="group"]');

    expect(wrapper.find(`#${group.attributes('aria-labelledby')}`).text()).toBe('Range');
    expect(wrapper.find(`#${group.attributes('aria-describedby')}`).text()).toBe('Of the chart');
  });

  it('points at no label or description it does not have', () => {
    const group = mountControl().find('[role="group"]');

    expect(group.attributes('aria-labelledby')).toBeUndefined();
    expect(group.attributes('aria-describedby')).toBeUndefined();
  });

  it('is a bordered, divided, flat bar, rounded lg, compact, picked buttons primary', () => {
    const toggle = mountControl().findComponent(VBtnToggle);

    expect(toggle.props()).toMatchObject({
      color: 'primary',
      variant: 'flat',
      density: 'compact',
      rounded: 'lg',
      border: true,
      divided: true,
      mandatory: true,
      multiple: false,
      disabled: false,
    });
    expect(mountControl().findComponent(VBtn).props('size')).toBe('default');
  });

  it.each([
    ['small', 'compact', 'small'],
    ['large', 'default', 'default'],
  ] as const)('is %s', (size, density, buttonSize) => {
    const wrapper = mountControl({ size });

    expect(wrapper.classes()).toContain(`fr-segmented-control--${size}`);
    expect(wrapper.findComponent(VBtnToggle).props('density')).toBe(density);
    expect(wrapper.findComponent(VBtn).props('size')).toBe(buttonSize);
  });

  it('rejects any other size', () => {
    const validator = (
      FrSegmentedControl as unknown as { props: { size: { validator: (v: string) => boolean } } }
    ).props.size.validator;

    expect(validator('large')).toBe(true);
    expect(validator('x-small')).toBe(false);
  });

  it('marks the picked option pressed, and reports a click on another', async () => {
    const wrapper = mountControl({ modelValue: 'Week' });

    expect(buttons(wrapper).map((button) => button.attributes('aria-pressed'))).toEqual([
      'false',
      'true',
      'false',
    ]);
    expect(buttons(wrapper)[1]!.classes()).toContain('v-btn--active');

    await buttons(wrapper)[2]!.trigger('click');

    expect(wrapper.emitted('update:modelValue')).toEqual([['Month']]);
  });

  it('keeps one picked, unless clearable', async () => {
    const kept = mountControl({ modelValue: 'Week' });
    await buttons(kept)[1]!.trigger('click');
    expect(kept.emitted('update:modelValue')).toBeUndefined();

    const cleared = mountControl({ modelValue: 'Week', clearable: true });
    await buttons(cleared)[1]!.trigger('click');
    expect(cleared.emitted('update:modelValue')).toEqual([[undefined]]);
  });

  it('picks several with multiple', async () => {
    const wrapper = mountControl({ modelValue: ['Day'], multiple: true });

    expect(buttons(wrapper).map((button) => button.attributes('aria-pressed'))).toEqual([
      'true',
      'false',
      'false',
    ]);
    await buttons(wrapper)[2]!.trigger('click');

    expect(wrapper.emitted('update:modelValue')).toEqual([[['Day', 'Month']]]);
  });

  it('reads object options through keys', async () => {
    const wrapper = mountControl({
      options: ranges,
      optionLabel: 'title',
      optionValue: 'key',
      optionDisabled: 'locked',
      idPrefix: 'range-',
    });

    expect(buttons(wrapper).map((button) => button.text())).toEqual(['Day', 'Week', 'Month']);
    expect(buttons(wrapper).map((button) => button.attributes('id'))).toEqual([
      'range-day',
      'range-week',
      'range-month',
    ]);
    expect(buttons(wrapper).map((button) => button.attributes('disabled'))).toEqual([
      undefined,
      undefined,
      '',
    ]);
    await buttons(wrapper)[1]!.trigger('click');
    expect(wrapper.emitted('update:modelValue')).toEqual([['week']]);
  });

  it('reads options through functions, plain values too', () => {
    const wrapper = mountControl({
      options: [1, 2, 3],
      optionLabel: (option: number) => `${option} days`,
      optionValue: (option: number) => option * 10,
      optionDisabled: (option: number) => option === 3,
      modelValue: 20,
    });

    expect(buttons(wrapper).map((button) => button.text())).toEqual(['1 days', '2 days', '3 days']);
    expect(buttons(wrapper)[1]!.attributes('aria-pressed')).toBe('true');
    expect(buttons(wrapper)[2]!.attributes('disabled')).toBe('');
  });

  it('reads the label from the default key', () => {
    const wrapper = mountControl({ options: [{ label: 'Day', value: 'd' }], modelValue: 'd' });

    expect(buttons(wrapper)[0]!.text()).toBe('Day');
    expect(buttons(wrapper)[0]!.attributes('aria-pressed')).toBe('true');
  });

  it('fills a button from the option slot, still named by its label', () => {
    const wrapper = mountControl(
      { options: ranges, optionLabel: 'title', optionValue: 'key' },
      {
        slots: {
          option: ({ option, index }: { option: (typeof ranges)[number]; index: number }) =>
            h('i', `${index}:${option.key}`),
        },
      },
    );

    expect(buttons(wrapper).map((button) => button.text())).toEqual(['0:day', '1:week', '2:month']);
    expect(buttons(wrapper).map((button) => button.attributes('aria-label'))).toEqual([
      'Day',
      'Week',
      'Month',
    ]);
  });

  it('names no button without the slot, as its text does', () => {
    expect(buttons(mountControl())[0]!.attributes('aria-label')).toBeUndefined();
  });

  it('disables every option', () => {
    const wrapper = mountControl({ disabled: true });

    expect(buttons(wrapper).every((button) => button.attributes('disabled') === '')).toBe(true);
  });

  it('stretches to the fields beside it with field-height', () => {
    expect(mountControl({ fieldHeight: true }).classes()).toContain(
      'fr-segmented-control--field-height',
    );
    expect(mountControl().classes()).not.toContain('fr-segmented-control--field-height');
  });

  it('puts class, style and width on the group and the other attributes on the bar', () => {
    const wrapper = mountControl(
      { width: 240 },
      { attrs: { class: 'mb-2', style: 'margin-top: 4px;', 'data-test': 'range' } },
    );

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-segmented-control', 'mb-2']));
    expect(wrapper.attributes('style')).toContain('margin-top: 4px');
    expect(wrapper.attributes('style')).toContain('width: 240px');
    expect(wrapper.attributes('data-test')).toBeUndefined();
    expect(wrapper.find('[role="group"]').attributes('data-test')).toBe('range');
  });
});

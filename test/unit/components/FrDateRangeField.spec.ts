import { flushPromises, type VueWrapper } from '@vue/test-utils';
import { VDatePicker } from 'vuetify/components';
import { FrDateRangeField, type FrDateRangePreset, FrTextField } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

/** The calendar renders in an overlay Vuetify moves to document.body, so mount there and read it */
function mountField(props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) {
  return mountWithVuetify(FrDateRangeField, {
    props: { id: 'season', ...props },
    attrs,
    attachTo: document.body,
  });
}

const byId = (id: string) => document.getElementById(id);
const menu = () => byId('season-menu');
const input = () => byId('season') as HTMLInputElement;

async function openCalendar(wrapper: VueWrapper) {
  await wrapper.find('.v-field').trigger('click');
  await flushPromises();
}

async function click(id: string) {
  byId(id)!.click();
  await flushPromises();
}

const presets: FrDateRangePreset[] = [
  { label: 'March', range: ['2026-03-01', '2026-03-31'] },
  { label: 'Spring', range: ['2026-03-20', '2026-06-20'] },
  { label: 'Winter', range: ['2025-12-21', '2026-03-19'] },
];

describe('FrDateRangeField', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    document.body.innerHTML = '';
  });

  it('is a read-only FrTextField marked fr-date-range-field, with a calendar icon', () => {
    const wrapper = mountField({ label: 'Season' });
    const field = wrapper.findComponent(FrTextField);

    expect(wrapper.find('.fr-date-range-field').classes()).toContain('field-group');
    expect(field.props()).toMatchObject({ readonly: true, icon: 'mdi-calendar-range' });
    expect(input().readOnly).toBe(true);
    expect(input().getAttribute('aria-haspopup')).toBe('dialog');
    expect(wrapper.find('label').attributes('for')).toBe('season');
  });

  it('shows the range in the locale, and nothing without one', async () => {
    const wrapper = mountField({ modelValue: ['2026-03-01', '2026-05-15'] });

    expect(input().value).toBe('Mar 1, 2026 – May 15, 2026');
    await wrapper.setProps({ modelValue: [] });
    expect(input().value).toBe('');
  });

  it('passes the label props, the look and the states on to the field', () => {
    const wrapper = mountField(
      {
        label: 'Season',
        description: 'Sowing',
        labelIcon: 'mdi-sprout',
        labelIconColor: 'success',
        labelSize: 'small',
        width: 320,
        placeholder: 'Pick a range',
        icon: 'mdi-calendar',
        error: 'Too long',
        invalid: true,
        required: true,
        size: 'large',
      },
      { class: 'season', 'data-test': 'season' },
    );

    expect(wrapper.findComponent(FrTextField).props()).toMatchObject({
      label: 'Season',
      description: 'Sowing',
      labelIcon: 'mdi-sprout',
      labelIconColor: 'success',
      labelSize: 'small',
      width: 320,
      placeholder: 'Pick a range',
      icon: 'mdi-calendar',
      error: 'Too long',
      invalid: true,
      required: true,
      size: 'large',
    });
    expect(wrapper.find('.fr-date-range-field').classes()).toContain('season');
    expect(input().closest('.v-text-field')!.getAttribute('data-test')).toBe('season');
  });

  it('generates an id when not given one', () => {
    mountWithVuetify(FrDateRangeField, { props: { label: 'Season' }, attachTo: document.body });

    const id = document.querySelector('input')!.id;
    expect(id).toBeTruthy();
    expect(document.querySelector('label')!.getAttribute('for')).toBe(id);
  });

  it('opens a calendar on the month the range ends in, named by the label', async () => {
    const wrapper = mountField({ label: 'Season', modelValue: ['2026-03-01', '2026-05-15'] });

    await openCalendar(wrapper);

    expect(menu()!.dataset.month).toBe('2026-05');
    expect(menu()!.getAttribute('role')).toBe('dialog');
    expect(menu()!.getAttribute('aria-label')).toBe('Season');
    expect(input().getAttribute('aria-expanded')).toBe('true');
    expect(byId('season-day-2026-05-15')!.getAttribute('aria-pressed')).toBe('true');
    expect(byId('season-day-2026-05-16')!.getAttribute('aria-pressed')).toBe('false');
  });

  it('opens on this month without a range, as "Choose dates" without a label', async () => {
    const wrapper = mountField();
    const now = new Date();

    await openCalendar(wrapper);

    expect(menu()!.dataset.month).toBe(
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`,
    );
    expect(menu()!.getAttribute('aria-label')).toBe('Choose dates');
  });

  it('starts a range on the first click and ends it on the second, then closes', async () => {
    const wrapper = mountField({ modelValue: ['2026-05-01', '2026-05-02'] });
    await openCalendar(wrapper);

    await click('season-day-2026-05-10');
    expect(byId('season-day-2026-05-10')!.getAttribute('aria-pressed')).toBe('true');
    expect(byId('season-day-2026-05-11')!.getAttribute('aria-pressed')).toBe('false');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    await click('season-day-2026-05-04');

    expect(wrapper.emitted('update:modelValue')).toEqual([[['2026-05-04', '2026-05-10']]]);
    expect(input().getAttribute('aria-expanded')).toBe('false');
  });

  it('follows the calendar to another month or year', async () => {
    const wrapper = mountField({ modelValue: ['2026-05-01', '2026-05-02'] });
    await openCalendar(wrapper);
    const picker = wrapper.findComponent(VDatePicker);

    picker.vm.$emit('update:month', 6);
    picker.vm.$emit('update:year', 2027);
    await flushPromises();

    expect(menu()!.dataset.month).toBe('2027-07');
  });

  it('makes a single picked day the whole range when the calendar closes', async () => {
    const wrapper = mountField({ modelValue: ['2026-05-01', '2026-05-02'] });
    await openCalendar(wrapper);

    await click('season-day-2026-05-10');
    await openCalendar(wrapper);

    expect(wrapper.emitted('update:modelValue')).toEqual([[['2026-05-10', '2026-05-10']]]);
  });

  it('changes nothing when the calendar closes untouched, or on the same range', async () => {
    const wrapper = mountField({ modelValue: ['2026-05-01', '2026-05-02'] });
    await openCalendar(wrapper);
    await openCalendar(wrapper);

    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    await openCalendar(wrapper);
    await click('season-day-2026-05-01');
    await click('season-day-2026-05-02');

    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('opens on Enter and Space, which the read-only input would otherwise ignore', async () => {
    const wrapper = mountField();

    await wrapper.find('input').trigger('keydown', { key: 'Enter' });
    await flushPromises();
    expect(menu()).not.toBeNull();
    await openCalendar(wrapper);
    await wrapper.find('input').trigger('keydown', { key: ' ' });
    await flushPromises();

    expect(input().getAttribute('aria-expanded')).toBe('true');
  });

  it.each([['disabled'], ['readonly']])('does not open when %s', async (state) => {
    const wrapper = mountField({ [state]: true });

    await openCalendar(wrapper);
    await wrapper.find('input').trigger('keydown', { key: 'Enter' });
    await flushPromises();

    expect(menu()).toBeNull();
  });

  it('bounds the calendar by min and max', async () => {
    const wrapper = mountField({ min: '2026-05-05', max: '2026-05-20' });
    await wrapper.setProps({ modelValue: ['2026-05-10', '2026-05-12'] });
    await openCalendar(wrapper);

    expect((byId('season-day-2026-05-04') as HTMLButtonElement).disabled).toBe(true);
    expect((byId('season-day-2026-05-05') as HTMLButtonElement).disabled).toBe(false);
    expect((byId('season-day-2026-05-21') as HTMLButtonElement).disabled).toBe(true);
  });

  it('lists the presets beside the calendar and picks one in a click', async () => {
    const wrapper = mountField({ presets });
    await openCalendar(wrapper);

    expect(byId('season-presets')!.getAttribute('aria-label')).toBe('Preset ranges');
    expect(byId('season-preset-1')!.dataset.label).toBe('Spring');
    expect(byId('season-presets')!.parentElement!.classList).toContain('flex-sm-row');

    await click('season-preset-1');

    expect(wrapper.emitted('update:modelValue')).toEqual([[['2026-03-20', '2026-06-20']]]);
    expect(input().getAttribute('aria-expanded')).toBe('false');
  });

  it('turns off presets that start before min or end after max', async () => {
    const wrapper = mountField({ presets, min: '2026-01-01', max: '2026-04-30' });
    await openCalendar(wrapper);
    const disabled = (index: number) =>
      byId(`season-preset-${index}`)!.classList.contains('v-list-item--disabled');

    expect([disabled(0), disabled(1), disabled(2)]).toEqual([false, true, true]);
  });

  it('draws no preset list without presets', async () => {
    const wrapper = mountField();
    await openCalendar(wrapper);

    expect(byId('season-presets')).toBeNull();
    expect(wrapper.findComponent(VDatePicker).exists()).toBe(true);
  });

  it('empties the range from the clear button, only when clearable', async () => {
    const plain = mountField({ modelValue: ['2026-05-01', '2026-05-02'] });
    expect(plain.findComponent(FrTextField).props('clearable')).toBe(false);
    plain.unmount();

    const wrapper = mountField({ modelValue: ['2026-05-01', '2026-05-02'], clearable: true });
    await wrapper.find('.v-field__clearable .v-icon').trigger('click');
    await flushPromises();

    expect(wrapper.emitted('update:modelValue')).toEqual([[[]]]);
  });

  it.each([['disabled'], ['readonly']])('hides the clear button when %s', (state) => {
    const wrapper = mountField({ clearable: true, [state]: true });

    expect(wrapper.findComponent(FrTextField).props('clearable')).toBe(false);
  });
});

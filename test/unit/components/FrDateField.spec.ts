import { flushPromises, type VueWrapper } from '@vue/test-utils';
import { VDatePicker } from 'vuetify/components';
import { FrDateField, FrTextField } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

/** The calendar renders in an overlay Vuetify moves to document.body, so mount there and read it */
function mountField(props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) {
  return mountWithVuetify(FrDateField, {
    props: { id: 'sown', ...props },
    attrs,
    attachTo: document.body,
  });
}

const byId = (id: string) => document.getElementById(id);
const menu = () => byId('sown-menu');
const input = () => byId('sown') as HTMLInputElement;

async function openCalendar(wrapper: VueWrapper) {
  await wrapper.find('.v-field').trigger('click');
  await flushPromises();
}

async function click(id: string) {
  byId(id)!.click();
  await flushPromises();
}

describe('FrDateField', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    document.body.innerHTML = '';
  });

  it('is a read-only FrTextField marked fr-date-field, with a calendar icon', () => {
    const wrapper = mountField({ label: 'Sown' });
    const field = wrapper.findComponent(FrTextField);

    expect(wrapper.find('.fr-date-field').classes()).toContain('field-group');
    expect(field.props()).toMatchObject({ readonly: true, icon: 'mdi-calendar' });
    expect(input().readOnly).toBe(true);
    expect(input().getAttribute('aria-haspopup')).toBe('dialog');
    expect(wrapper.find('label').attributes('for')).toBe('sown');
  });

  it('shows the day in the locale, and nothing without one', async () => {
    const wrapper = mountField({ modelValue: '2026-03-01' });

    expect(input().value).toBe('Mar 1, 2026');
    await wrapper.setProps({ modelValue: null });
    expect(input().value).toBe('');
  });

  it('passes the label props, the hint, the look and the states on to the field', () => {
    const wrapper = mountField(
      {
        label: 'Sown',
        description: 'Into the bed',
        labelIcon: 'mdi-sprout',
        labelIconColor: 'success',
        labelSize: 'small',
        labelPosition: 'inside',
        width: 320,
        placeholder: 'Pick a day',
        hint: 'The day the seeds went in',
        persistentHint: true,
        icon: 'mdi-seed',
        error: 'Too early',
        invalid: true,
        required: true,
        size: 'large',
      },
      { class: 'sown', 'data-test': 'sown' },
    );

    expect(wrapper.findComponent(FrTextField).props()).toMatchObject({
      label: 'Sown',
      description: 'Into the bed',
      labelIcon: 'mdi-sprout',
      labelIconColor: 'success',
      labelSize: 'small',
      labelPosition: 'inside',
      width: 320,
      placeholder: 'Pick a day',
      hint: 'The day the seeds went in',
      persistentHint: true,
      icon: 'mdi-seed',
      error: 'Too early',
      invalid: true,
      required: true,
      size: 'large',
    });
    expect(wrapper.find('.fr-date-field').classes()).toContain('sown');
    expect(input().closest('.v-text-field')!.getAttribute('data-test')).toBe('sown');
  });

  it('generates an id when not given one', () => {
    mountWithVuetify(FrDateField, { props: { label: 'Sown' }, attachTo: document.body });

    const id = document.querySelector('input')!.id;
    expect(id).toBeTruthy();
    expect(document.querySelector('label')!.getAttribute('for')).toBe(id);
  });

  it('opens a calendar on the month of its day, named by the label', async () => {
    const wrapper = mountField({ label: 'Sown', modelValue: '2026-05-15' });

    await openCalendar(wrapper);

    expect(menu()!.dataset.month).toBe('2026-05');
    expect(menu()!.getAttribute('role')).toBe('dialog');
    expect(menu()!.getAttribute('aria-label')).toBe('Sown');
    expect(input().getAttribute('aria-expanded')).toBe('true');
    expect(byId('sown-day-2026-05-15')!.getAttribute('aria-pressed')).toBe('true');
    expect(byId('sown-day-2026-05-16')!.getAttribute('aria-pressed')).toBe('false');
  });

  it('opens on this month without a day, as "Choose a date" without a label', async () => {
    const wrapper = mountField();
    const now = new Date();

    await openCalendar(wrapper);

    expect(menu()!.dataset.month).toBe(
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`,
    );
    expect(menu()!.getAttribute('aria-label')).toBe('Choose a date');
  });

  it('picks a day in one click, then closes', async () => {
    const wrapper = mountField({ modelValue: '2026-05-01' });
    await openCalendar(wrapper);

    await click('sown-day-2026-05-10');

    expect(wrapper.emitted('update:modelValue')).toEqual([['2026-05-10']]);
    expect(input().getAttribute('aria-expanded')).toBe('false');
  });

  it('changes nothing when the calendar closes untouched, or on the same day', async () => {
    const wrapper = mountField({ modelValue: '2026-05-01' });
    await openCalendar(wrapper);
    await openCalendar(wrapper);

    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    await openCalendar(wrapper);
    wrapper.findComponent(VDatePicker).vm.$emit('update:modelValue', new Date(2026, 4, 1));
    await flushPromises();

    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    expect(input().getAttribute('aria-expanded')).toBe('false');
  });

  it('follows the calendar to another month or year', async () => {
    const wrapper = mountField({ modelValue: '2026-05-01' });
    await openCalendar(wrapper);
    const picker = wrapper.findComponent(VDatePicker);

    picker.vm.$emit('update:month', 6);
    picker.vm.$emit('update:year', 2027);
    await flushPromises();

    expect(menu()!.dataset.month).toBe('2027-07');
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
    const wrapper = mountField({ min: '2026-05-05', max: '2026-05-20', modelValue: '2026-05-10' });
    await openCalendar(wrapper);

    expect((byId('sown-day-2026-05-04') as HTMLButtonElement).disabled).toBe(true);
    expect((byId('sown-day-2026-05-05') as HTMLButtonElement).disabled).toBe(false);
    expect((byId('sown-day-2026-05-21') as HTMLButtonElement).disabled).toBe(true);
  });

  it('empties the field from the clear button, only when clearable', async () => {
    const plain = mountField({ modelValue: '2026-05-01' });
    expect(plain.findComponent(FrTextField).props('clearable')).toBe(false);
    plain.unmount();

    const wrapper = mountField({ modelValue: '2026-05-01', clearable: true });
    await wrapper.find('.v-field__clearable .v-icon').trigger('click');
    await flushPromises();

    expect(wrapper.emitted('update:modelValue')).toEqual([[null]]);
  });

  it.each([['disabled'], ['readonly']])('hides the clear button when %s', (state) => {
    const wrapper = mountField({ clearable: true, [state]: true });

    expect(wrapper.findComponent(FrTextField).props('clearable')).toBe(false);
  });
});

import { flushPromises, type VueWrapper } from '@vue/test-utils';
import { h } from 'vue';
import { VTimePicker } from 'vuetify/components';
import { FrLabelsProvider, FrTextField, FrTimeField } from '../../../src';
import { formatTime, isTime, parseTime } from '../../../src/components/FrTimeField/time';
import { mountWithVuetify } from '../helpers/mount';

/** The clock renders in an overlay Vuetify moves to document.body, so mount there and read it */
function mountField(props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) {
  return mountWithVuetify(FrTimeField, {
    props: { id: 'weighed', ...props },
    attrs,
    attachTo: document.body,
  });
}

const byId = (id: string) => document.getElementById(id);
const menu = () => byId('weighed-menu');
const input = () => byId('weighed') as HTMLInputElement;
const openButton = () => byId('weighed-open') as HTMLButtonElement;
const messages = () => byId('weighed-messages')?.textContent ?? '';

async function type(wrapper: VueWrapper, text: string, commit: 'blur' | 'enter' = 'blur') {
  const field = wrapper.find('input');
  await field.setValue(text);
  if (commit === 'blur') {
    await field.trigger('blur');
  } else {
    await field.trigger('keydown', { key: 'Enter' });
  }
  await flushPromises();
}

async function openClock() {
  openButton().click();
  await flushPromises();
}

const picker = (wrapper: VueWrapper) => wrapper.findComponent(VTimePicker);

describe('parseTime', () => {
  it.each([
    ['9', '09:00'],
    ['21', '21:00'],
    ['0', '00:00'],
    ['9:30', '09:30'],
    ['09.30', '09:30'],
    ['21 30', '21:30'],
    ['930', '09:30'],
    ['0930', '09:30'],
    ['2130', '21:30'],
    ['  23:59  ', '23:59'],
    ['9pm', '21:00'],
    ['9:30 PM', '21:30'],
    ['9.30p', '21:30'],
    ['930am', '09:30'],
    ['12am', '00:00'],
    ['12:15 a', '00:15'],
    ['12pm', '12:00'],
    ['1 PM', '13:00'],
  ])('reads %j as %s', (text, time) => {
    expect(parseTime(text)).toBe(time);
  });

  it.each([
    [''],
    ['abc'],
    ['24'],
    ['24:00'],
    ['9:60'],
    ['9:3'],
    ['12345'],
    ['14pm'],
    ['0am'],
    ['13:00 am'],
    ['9:30 xm'],
    ['9:30:00'],
  ])('reads %j as no time', (text) => {
    expect(parseTime(text)).toBeNull();
  });
});

describe('formatTime and isTime', () => {
  it.each([
    ['00:05', '12:05 AM'],
    ['09:30', '9:30 AM'],
    ['12:00', '12:00 PM'],
    ['23:45', '11:45 PM'],
  ])('shows %s as %s on a 12-hour clock, and unchanged on a 24-hour one', (time, ampm) => {
    expect(formatTime(time, 'ampm')).toBe(ampm);
    expect(formatTime(time, '24hr')).toBe(time);
  });

  it('takes only HH:mm on a 24-hour clock as a time', () => {
    expect(isTime('00:00')).toBe(true);
    expect(isTime('23:59')).toBe(true);
    expect(['24:00', '9:30', '09:30:00', '', null, 930].some(isTime)).toBe(false);
  });
});

describe('FrTimeField', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    document.body.innerHTML = '';
  });

  it('is a typeable FrTextField marked fr-time-field, with a clock button at its start', () => {
    const wrapper = mountField({ label: 'Weighed at' });

    expect(wrapper.find('.fr-time-field').classes()).toContain('field-group');
    expect(input().readOnly).toBe(false);
    expect(input().getAttribute('autocomplete')).toBe('off');
    expect(wrapper.find('label').attributes('for')).toBe('weighed');
    expect(openButton().getAttribute('aria-label')).toBe('Choose Weighed at');
    expect(openButton().querySelector('.mdi-clock-outline')).not.toBeNull();
    expect(openButton().closest('.v-field__prepend-inner')).not.toBeNull();
  });

  it('shows the time in its format, with an example time as the placeholder', async () => {
    const wrapper = mountField({ modelValue: '14:05' });

    expect(input().value).toBe('14:05');
    expect(input().placeholder).toBe('14:30');
    await wrapper.setProps({ format: 'ampm' });
    expect(input().value).toBe('2:05 PM');
    expect(input().placeholder).toBe('2:30 PM');
    await wrapper.setProps({ modelValue: null });
    expect(input().value).toBe('');
    await wrapper.setProps({ placeholder: 'When?' });
    expect(input().placeholder).toBe('When?');
  });

  it.each([['25:00'], ['9:30'], ['09:30:00']])(
    'shows a malformed model %j as empty, and sends nothing',
    (value) => {
      const wrapper = mountField({ modelValue: value });

      expect(input().value).toBe('');
      expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    },
  );

  it('passes the label props, the hint, the look and the states on to the field', () => {
    const wrapper = mountField(
      {
        label: 'Weighed at',
        description: 'On the scale',
        labelIcon: 'mdi-scale',
        labelIconColor: 'success',
        labelSize: 'small',
        labelPosition: 'inside',
        width: 320,
        hint: 'Morning, before breakfast',
        persistentHint: true,
        error: 'Too early',
        invalid: true,
        required: true,
        size: 'large',
      },
      { class: 'weighed', 'data-test': 'weighed' },
    );

    expect(wrapper.findComponent(FrTextField).props()).toMatchObject({
      label: 'Weighed at',
      description: 'On the scale',
      labelIcon: 'mdi-scale',
      labelIconColor: 'success',
      labelSize: 'small',
      labelPosition: 'inside',
      width: 320,
      hint: 'Morning, before breakfast',
      persistentHint: true,
      error: 'Too early',
      invalid: true,
      required: true,
      size: 'large',
    });
    expect(wrapper.find('.fr-time-field').classes()).toContain('weighed');
    expect(input().closest('.v-text-field')!.getAttribute('data-test')).toBe('weighed');
  });

  it('takes its own icon for the clock button', () => {
    mountField({ icon: 'mdi-scale' });

    expect(openButton().querySelector('.mdi-scale')).not.toBeNull();
  });

  it('generates an id when not given one', () => {
    mountWithVuetify(FrTimeField, { props: { label: 'Weighed at' }, attachTo: document.body });

    const id = document.querySelector('input')!.id;
    expect(id).toBeTruthy();
    expect(document.querySelector('label')!.getAttribute('for')).toBe(id);
    expect(byId(`${id}-open`)).not.toBeNull();
  });

  describe('typing', () => {
    it('sends the typed time on leaving the field, and shows it in the format', async () => {
      const wrapper = mountField({ format: 'ampm' });

      await type(wrapper, '930pm');

      expect(wrapper.emitted('update:modelValue')).toEqual([['21:30']]);
      expect(input().value).toBe('9:30 PM');
    });

    it('sends the typed time on Enter', async () => {
      const wrapper = mountField();

      await type(wrapper, '7.05', 'enter');

      expect(wrapper.emitted('update:modelValue')).toEqual([['07:05']]);
      expect(input().value).toBe('07:05');
    });

    it('sends nothing for a keystroke, or for the time it already holds', async () => {
      const wrapper = mountField({ modelValue: '07:05' });

      await wrapper.find('input').setValue('7:0');
      expect(wrapper.emitted('update:modelValue')).toBeUndefined();
      await type(wrapper, '705');

      expect(wrapper.emitted('update:modelValue')).toBeUndefined();
      expect(input().value).toBe('07:05');
    });

    it('keeps text that is no time, with an error, and sends null', async () => {
      const wrapper = mountField({ modelValue: '07:05' });

      await type(wrapper, 'soon');

      expect(input().value).toBe('soon');
      expect(messages()).toBe('Enter a time such as 14:30');
      expect(wrapper.emitted('update:modelValue')).toEqual([[null]]);
    });

    it('gives the example in the format, and sends nothing when already empty', async () => {
      const wrapper = mountField({ format: 'ampm' });

      await type(wrapper, '14pm');

      expect(messages()).toBe('Enter a time such as 2:30 PM');
      expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    });

    it('keeps the text and the error when its null comes back through v-model', async () => {
      const wrapper = mountField({
        modelValue: '07:05',
        'onUpdate:modelValue': (value: string | null) => wrapper.setProps({ modelValue: value }),
      });

      await type(wrapper, 'soon');

      expect(input().value).toBe('soon');
      expect(messages()).toBe('Enter a time such as 14:30');
    });

    it.each([
      [{ min: '08:00', max: '18:00' }, '07:59', 'Choose a time between 08:00 and 18:00'],
      [{ min: '08:00', max: '18:00' }, '18:01', 'Choose a time between 08:00 and 18:00'],
      [{ min: '08:00' }, '7', 'Choose a time from 08:00'],
      [{ max: '18:00' }, '19', 'Choose a time until 18:00'],
      [{ max: '18:00', format: 'ampm' }, '19', 'Choose a time until 6:00 PM'],
    ])('with %o, keeps %s with an error and no time', async (bounds, text, error) => {
      const wrapper = mountField(bounds);

      await type(wrapper, text);

      expect(input().value).toBe(text);
      expect(messages()).toBe(error);
      expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    });

    it('takes a time on min or max, and ignores bounds that are no time', async () => {
      const wrapper = mountField({ min: '08:00', max: 'late' });

      await type(wrapper, '8');
      await type(wrapper, '23:59');

      expect(wrapper.emitted('update:modelValue')).toEqual([['08:00'], ['23:59']]);
    });

    it('keeps a typed time off the step as typed', async () => {
      const wrapper = mountField({ step: 15 });

      await type(wrapper, '9:07');

      expect(wrapper.emitted('update:modelValue')).toEqual([['09:07']]);
    });

    it('clears its error once a time is typed, or the model is set from outside', async () => {
      const wrapper = mountField();

      await type(wrapper, 'soon');
      await type(wrapper, '9');
      expect(messages()).toBe('');

      await type(wrapper, 'later');
      await wrapper.setProps({ modelValue: '10:00' });
      expect(messages()).toBe('');
      expect(input().value).toBe('10:00');
    });

    it('keeps its text and error when the format changes', async () => {
      const wrapper = mountField();

      await type(wrapper, 'soon');
      await wrapper.setProps({ format: 'ampm' });

      expect(input().value).toBe('soon');
    });

    it('sends null when the text is emptied, and clears its error', async () => {
      const wrapper = mountField({ modelValue: '07:05' });

      await type(wrapper, '  ');

      expect(input().value).toBe('');
      expect(wrapper.emitted('update:modelValue')).toEqual([[null]]);

      await type(wrapper, 'soon');
      await type(wrapper, '');
      expect(messages()).toBe('');
    });

    it('lets the error prop win over its own', async () => {
      const wrapper = mountField({ error: 'Weigh in first' });

      await type(wrapper, 'soon');

      expect(messages()).toBe('Weigh in first');
    });

    it.each([['disabled'], ['readonly']])('takes no typed time when %s', async (state) => {
      const wrapper = mountField({ [state]: true, modelValue: '07:05' });

      await wrapper.find('input').trigger('blur');
      await wrapper.find('input').trigger('keydown', { key: 'Enter' });

      expect(wrapper.emitted('update:modelValue')).toBeUndefined();
      expect(input().readOnly || input().disabled).toBe(true);
    });

    it('takes its messages from an FrLabelsProvider', async () => {
      const wrapper = mountWithVuetify(
        {
          render: () =>
            h(
              FrLabelsProvider,
              {
                labels: {
                  timeField: {
                    invalid: (example: string) => `Zum Beispiel ${example}`,
                    open: () => 'Uhr',
                  },
                },
              },
              () => h(FrTimeField, { id: 'weighed' }),
            ),
        },
        { attachTo: document.body },
      );

      await type(wrapper, 'bald');

      expect(messages()).toBe('Zum Beispiel 14:30');
      expect(openButton().getAttribute('aria-label')).toBe('Uhr');
    });
  });

  describe('the clock', () => {
    it('opens from the clock button on the hours, named by the label', async () => {
      mountField({ label: 'Weighed at', modelValue: '07:05' });

      await openClock();

      expect(menu()!.getAttribute('role')).toBe('dialog');
      expect(menu()!.getAttribute('aria-label')).toBe('Weighed at');
      expect(menu()!.dataset.view).toBe('hour');
      expect(openButton().getAttribute('aria-expanded')).toBe('true');
    });

    it('opens on ArrowDown in the field, as "Choose a time" without a label', async () => {
      const wrapper = mountField();

      await wrapper.find('input').trigger('keydown', { key: 'ArrowDown' });
      await flushPromises();

      expect(menu()!.getAttribute('aria-label')).toBe('Choose a time');
      expect(openButton().getAttribute('aria-label')).toBe('Choose a time');
    });

    it.each([['disabled'], ['readonly']])('does not open when %s', async (state) => {
      const wrapper = mountField({ [state]: true });

      await openClock();
      await wrapper.find('input').trigger('keydown', { key: 'ArrowDown' });
      await flushPromises();

      expect(menu()).toBeNull();
      expect(openButton().disabled).toBe(true);
    });

    it('hands the clock the time, the format and the bounds', async () => {
      const wrapper = mountField({
        modelValue: '07:05',
        format: 'ampm',
        min: '06:00',
        max: 'late',
      });
      await openClock();

      expect(picker(wrapper).props()).toMatchObject({
        modelValue: '07:05',
        format: 'ampm',
        min: '06:00',
        max: undefined,
      });
    });

    it('hands the clock no time for a malformed model', async () => {
      const wrapper = mountField({ modelValue: '9:30' });
      await openClock();

      expect(picker(wrapper).props('modelValue')).toBeNull();
    });

    it('offers the minutes on the step', async () => {
      const wrapper = mountField({ step: 15 });
      await openClock();
      const allowed = picker(wrapper).props('allowedMinutes') as (minute: number) => boolean;

      expect([0, 15, 30, 45].every(allowed)).toBe(true);
      expect([1, 5, 10, 59].some(allowed)).toBe(false);
    });

    it('sends each time picked and shows it, then closes once the minutes are picked', async () => {
      const wrapper = mountField({ modelValue: '07:05', format: 'ampm' });
      await openClock();

      picker(wrapper).vm.$emit('update:hour', 21);
      picker(wrapper).vm.$emit('update:modelValue', '21:05');
      picker(wrapper).vm.$emit('update:viewMode', 'minute');
      await flushPromises();
      expect(menu()!.dataset.view).toBe('minute');
      expect(input().value).toBe('9:05 PM');

      picker(wrapper).vm.$emit('update:modelValue', '21:45');
      picker(wrapper).vm.$emit('update:minute', 45);
      await flushPromises();

      expect(wrapper.emitted('update:modelValue')).toEqual([['21:05'], ['21:45']]);
      expect(input().value).toBe('9:45 PM');
      expect(openButton().getAttribute('aria-expanded')).toBe('false');
    });

    it('takes an hour picked into an empty field as that hour on the dot', async () => {
      const wrapper = mountField();
      await openClock();

      picker(wrapper).vm.$emit('update:hour', 9);
      await flushPromises();

      expect(wrapper.emitted('update:modelValue')).toEqual([['09:00']]);
      expect(input().value).toBe('09:00');
    });

    it('ignores a cleared clock', async () => {
      const wrapper = mountField({ modelValue: '07:05' });
      await openClock();

      picker(wrapper).vm.$emit('update:modelValue', null);
      await flushPromises();

      expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    });

    it('clears a typing error once a time is picked', async () => {
      const wrapper = mountField();
      await type(wrapper, 'soon');
      await openClock();

      picker(wrapper).vm.$emit('update:hour', 9);
      await flushPromises();

      expect(messages()).toBe('');
      expect(input().value).toBe('09:00');
    });

    it('opens on the hours again after closing on the minutes', async () => {
      const wrapper = mountField({ modelValue: '07:05' });
      await openClock();
      picker(wrapper).vm.$emit('update:viewMode', 'minute');
      picker(wrapper).vm.$emit('update:minute', 5);
      await flushPromises();

      // A second click on the activator doesn't reopen a VMenu in jsdom; ArrowDown does
      await wrapper.find('input').trigger('keydown', { key: 'ArrowDown' });
      await flushPromises();

      expect(menu()!.dataset.view).toBe('hour');
    });
  });

  it('empties the field from the clear button, only when clearable', async () => {
    const plain = mountField({ modelValue: '07:05' });
    expect(plain.findComponent(FrTextField).props('clearable')).toBe(false);
    plain.unmount();

    const wrapper = mountField({ modelValue: '07:05', clearable: true });
    await wrapper.find('.v-field__clearable .v-icon').trigger('click');
    await flushPromises();

    expect(wrapper.emitted('update:modelValue')).toEqual([[null]]);
    expect(input().value).toBe('');
  });

  it.each([['disabled'], ['readonly']])('hides the clear button when %s', (state) => {
    const wrapper = mountField({ clearable: true, [state]: true });

    expect(wrapper.findComponent(FrTextField).props('clearable')).toBe(false);
  });
});

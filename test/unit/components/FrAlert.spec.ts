import { h } from 'vue';
import { VAlert, VAlertTitle } from 'vuetify/components';
import { FrAlert } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

// VAlert's root is a transition. Test Utils stubs those, and the stub would keep the attributes;
// a real Transition hands them on to the alert, so these mounts use the real one
const realTransition = { global: { stubs: { transition: false } } };

describe('FrAlert', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VAlert, marked fr-alert, in the body type', () => {
    const wrapper = mountWithVuetify(FrAlert);

    expect(wrapper.findAllComponents(VAlert)).toHaveLength(1);
    expect(wrapper.find('.v-alert').classes()).toEqual(
      expect.arrayContaining(['fr-alert', 'text-body-medium']),
    );
  });

  it('is tonal, rounded and the standard height, whatever the caller passes', () => {
    const alert = mountWithVuetify(FrAlert, {
      attrs: { variant: 'outlined', rounded: 0, density: 'compact' },
    }).findComponent(VAlert);

    expect(alert.props()).toMatchObject({ variant: 'tonal', rounded: 'lg', density: 'default' });
  });

  it('is compact with size="small"', () => {
    const alert = mountWithVuetify(FrAlert, { props: { size: 'small' } }).findComponent(VAlert);

    expect(alert.props('density')).toBe('compact');
  });

  it.each([
    [undefined, 'info', 'text-info'],
    ['success', 'success', 'text-success'],
    ['info', 'info', 'text-info'],
    ['warning', 'warning', 'text-warning'],
    ['danger', 'error', 'text-error'],
  ] as const)('draws type %s as Vuetify %s', (type, vuetifyType, colour) => {
    const wrapper = mountWithVuetify(FrAlert, { props: type ? { type } : {} });

    expect(wrapper.findComponent(VAlert).props('type')).toBe(vuetifyType);
    expect(wrapper.find('.v-alert').classes()).toContain(colour);
    expect(wrapper.find('.v-alert__prepend .v-icon').exists()).toBe(true);
  });

  it('takes its colour from color, which wins over the deprecated type', () => {
    const alert = (props: Record<string, unknown>) =>
      mountWithVuetify(FrAlert, { props }).findComponent(VAlert).props('type');

    expect(alert({ color: 'danger' })).toBe('error');
    expect(alert({ color: 'success', type: 'warning' })).toBe('success');
  });

  it('shows the given icon in place of the type icon', () => {
    const wrapper = mountWithVuetify(FrAlert, { props: { type: 'danger', icon: 'mdi-sprout' } });

    expect(wrapper.find('.v-alert__prepend .mdi-sprout').exists()).toBe(true);
  });

  it('is read out as it appears unless live is off, when it is a note', () => {
    const live = mountWithVuetify(FrAlert, { props: { text: 'Frost' }, ...realTransition });
    expect(live.find('.v-alert').attributes('role')).toBe('alert');
    live.unmount();

    const note = mountWithVuetify(FrAlert, {
      props: { text: 'Frost', live: false },
      ...realTransition,
    });
    expect(note.find('.v-alert').attributes('role')).toBe('note');
  });

  it('renders the title and text props once each', () => {
    const wrapper = mountWithVuetify(FrAlert, {
      props: { title: 'Frost tonight', text: 'Cover the seedlings.' },
    });

    expect(wrapper.findAllComponents(VAlertTitle)).toHaveLength(1);
    expect(wrapper.find('.v-alert-title').text()).toBe('Frost tonight');
    expect(wrapper.find('.v-alert__content').text()).toBe('Frost tonightCover the seedlings.');
  });

  it('renders no title without a title prop or slot', () => {
    const wrapper = mountWithVuetify(FrAlert, { props: { text: 'Cover the seedlings.' } });

    expect(wrapper.findComponent(VAlertTitle).exists()).toBe(false);
  });

  it('prefers the title and default slots over the props', () => {
    const wrapper = mountWithVuetify(FrAlert, {
      props: { title: 'Prop title', text: 'Prop text' },
      slots: {
        title: () => h('b', { class: 'slot-title' }, 'Slot title'),
        default: () => h('p', { class: 'slot-body' }, 'Slot body'),
      },
    });

    expect(wrapper.find('.v-alert-title .slot-title').text()).toBe('Slot title');
    expect(wrapper.find('.v-alert__content .slot-body').text()).toBe('Slot body');
    expect(wrapper.text()).not.toContain('Prop');
  });

  it('puts the action slot beside the message, before the close button', () => {
    const wrapper = mountWithVuetify(FrAlert, {
      props: { text: 'Frost', closable: true },
      slots: { action: () => h('button', { class: 'retry' }, 'Retry') },
    });
    const append = wrapper.find('.v-alert').element.querySelector('.v-alert__append');

    expect(append?.querySelector('.retry')?.textContent).toBe('Retry');
    expect(append?.nextElementSibling?.classList).toContain('v-alert__close');
  });

  it('renders no action area without the action slot, and ignores an append slot', () => {
    const wrapper = mountWithVuetify(FrAlert, {
      props: { text: 'Frost' },
      slots: { append: () => h('span', { class: 'old' }, 'Old') },
    });

    expect(wrapper.find('.v-alert__append').exists()).toBe(false);
    expect(wrapper.find('.old').exists()).toBe(false);
  });

  it('has no close button unless closable', () => {
    expect(mountWithVuetify(FrAlert).find('.v-alert__close').exists()).toBe(false);
  });

  it('hides itself and emits close and v-model false when its close button is clicked', async () => {
    const onUpdate = vi.fn();
    const wrapper = mountWithVuetify(FrAlert, {
      props: { closable: true, text: 'Frost', 'onUpdate:modelValue': onUpdate },
    });

    await wrapper.find('.v-alert__close button').trigger('click');

    expect(wrapper.emitted('close')).toHaveLength(1);
    expect(onUpdate).toHaveBeenLastCalledWith(false);
    expect(wrapper.find('.v-alert').exists()).toBe(false);
  });

  it('shows and hides through v-model', async () => {
    const wrapper = mountWithVuetify(FrAlert, { props: { text: 'Frost', modelValue: false } });
    expect(wrapper.find('.v-alert').exists()).toBe(false);

    await wrapper.setProps({ modelValue: true });
    expect(wrapper.find('.v-alert').exists()).toBe(true);
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrAlert, {
      attrs: { class: 'plot-alert', 'data-test': 'alert', id: 'plot', 'max-width': 600 },
      ...realTransition,
    });
    const alert = wrapper.find('.v-alert');

    expect(alert.classes()).toEqual(expect.arrayContaining(['fr-alert', 'plot-alert']));
    expect(alert.attributes()).toMatchObject({ 'data-test': 'alert', id: 'plot' });
    expect(alert.attributes('style')).toContain('max-width: 600px');
  });
});

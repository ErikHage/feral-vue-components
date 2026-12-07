import { VIcon } from 'vuetify/components';
import { FrIcon } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrIcon', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VIcon, marked fr-icon', () => {
    const wrapper = mountWithVuetify(FrIcon, { props: { icon: 'mdi-sprout' } });

    expect(wrapper.findAllComponents(VIcon)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-icon', 'fr-icon']));
  });

  it('shows the icon named by icon', () => {
    const wrapper = mountWithVuetify(FrIcon, { props: { icon: 'mdi-watering-can' } });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['mdi', 'mdi-watering-can']));
  });

  it('resolves Vuetify icon aliases', () => {
    const wrapper = mountWithVuetify(FrIcon, { props: { icon: '$close' } });

    expect(wrapper.classes()).toContain('mdi-close');
  });

  it('ignores text in a slot: the icon prop names it', () => {
    const wrapper = mountWithVuetify(FrIcon, {
      props: { icon: 'mdi-sprout' },
      slots: { default: 'mdi-pencil' },
    } as never);

    expect(wrapper.classes()).toContain('mdi-sprout');
    expect(wrapper.classes()).not.toContain('mdi-pencil');
  });

  it('is the size of the text around it, in its colour, unless told otherwise', () => {
    const icon = mountWithVuetify(FrIcon, { props: { icon: 'mdi-sprout' } }).findComponent(VIcon);

    expect(icon.props()).toMatchObject({ size: 'default', start: false, end: false });
    expect(icon.props('color')).toBeUndefined();
  });

  it.each(['x-small', 'small', 'large', 'x-large'] as const)('takes size %s', (size) => {
    const wrapper = mountWithVuetify(FrIcon, { props: { icon: 'mdi-sprout', size } });

    expect(wrapper.classes()).toContain(`v-icon--size-${size}`);
  });

  it.each([32, '32'] as const)('takes a size in pixels, as %j', (size) => {
    const wrapper = mountWithVuetify(FrIcon, { props: { icon: 'mdi-sprout', size } });

    expect(wrapper.attributes('style')).toContain('font-size: 32px');
  });

  it('warns about a size it does not know', () => {
    mountWithVuetify(FrIcon, { props: { icon: 'mdi-sprout', size: 'huge' as never } });

    expect(String(warn.mock.calls[0]?.[0])).toContain('Invalid prop');
    warn.mockClear();
  });

  it.each([
    ['primary', 'text-primary'],
    ['danger', 'text-error'],
    ['green', 'text-green'],
    ['contrast', 'text-white'],
  ])('draws color %s in Vuetify colour %s', (color, cls) => {
    const wrapper = mountWithVuetify(FrIcon, { props: { icon: 'mdi-sprout', color } });

    expect(wrapper.classes()).toContain(cls);
  });

  it('draws neutral in the colour of the text around it', () => {
    const icon = mountWithVuetify(FrIcon, {
      props: { icon: 'mdi-sprout', color: 'neutral' },
    }).findComponent(VIcon);

    expect(icon.props('color')).toBeUndefined();
  });

  it('warns about a colour it does not know', () => {
    mountWithVuetify(FrIcon, { props: { icon: 'mdi-sprout', color: 'fuchsia' } });

    expect(String(warn.mock.calls[0]?.[0])).toContain('Invalid prop');
    warn.mockClear();
  });

  it('spaces itself from text with start and end', () => {
    const start = mountWithVuetify(FrIcon, { props: { icon: 'mdi-sprout', start: true } });
    const end = mountWithVuetify(FrIcon, { props: { icon: 'mdi-sprout', end: true } });

    expect(start.classes()).toContain('v-icon--start');
    expect(end.classes()).toContain('v-icon--end');
  });

  it('is decoration, hidden from assistive tech, without a label', () => {
    const wrapper = mountWithVuetify(FrIcon, { props: { icon: 'mdi-sprout' } });

    expect(wrapper.attributes('aria-hidden')).toBe('true');
    expect(wrapper.attributes('role')).toBeUndefined();
    expect(wrapper.attributes('aria-label')).toBeUndefined();
  });

  it('is an image named by its label', () => {
    const wrapper = mountWithVuetify(FrIcon, {
      props: { icon: 'mdi-alert', label: 'Overdue' },
    });

    expect(wrapper.attributes()).toMatchObject({
      role: 'img',
      'aria-label': 'Overdue',
      'aria-hidden': 'false',
    });
  });

  it("passes a click handler and the caller's aria-label on", async () => {
    const onClick = vi.fn();
    const wrapper = mountWithVuetify(FrIcon, {
      props: { icon: 'mdi-pencil' },
      attrs: { onClick, 'aria-label': 'Edit' },
    });

    await wrapper.trigger('click');

    expect(wrapper.attributes()).toMatchObject({ role: 'button', 'aria-label': 'Edit' });
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrIcon, {
      props: { icon: 'mdi-sprout' },
      attrs: { class: 'mr-2', 'data-test': 'icon' },
    });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-icon', 'fr-icon', 'mr-2']));
    expect(wrapper.attributes('data-test')).toBe('icon');
  });
});

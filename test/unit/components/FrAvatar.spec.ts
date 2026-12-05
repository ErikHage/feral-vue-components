import { h } from 'vue';
import { VAvatar, VIcon, VImg } from 'vuetify/components';
import { FrAvatar } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrAvatar', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VAvatar, marked fr-avatar, a see-through circle by default', () => {
    const wrapper = mountWithVuetify(FrAvatar);
    const avatar = wrapper.findComponent(VAvatar);

    expect(wrapper.findAllComponents(VAvatar)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-avatar', 'fr-avatar']));
    expect(avatar.props('color')).toBeUndefined();
    expect(wrapper.classes()).not.toContain('rounded-lg');
  });

  it('shows short text such as initials', () => {
    expect(mountWithVuetify(FrAvatar, { props: { text: 'EH' } }).text()).toBe('EH');
    expect(mountWithVuetify(FrAvatar, { props: { text: 7 } }).text()).toBe('7');
  });

  it('shows an icon, at its own size, over the text', () => {
    const wrapper = mountWithVuetify(FrAvatar, {
      props: { icon: 'mdi-sprout', iconSize: 18, text: 'EH' },
    });
    const icon = wrapper.findComponent(VIcon);

    expect(icon.props()).toMatchObject({ icon: 'mdi-sprout', size: 18 });
    expect(wrapper.text()).not.toContain('EH');
  });

  it('shows a picture filling it, with an empty alt unless given one, over an icon', () => {
    const decorative = mountWithVuetify(FrAvatar, {
      props: { image: '/plot.png', icon: 'mdi-sprout' },
    });
    expect(decorative.findComponent(VImg).props()).toMatchObject({
      src: '/plot.png',
      alt: '',
      cover: true,
    });
    expect(decorative.findComponent(VIcon).exists()).toBe(false);
    decorative.unmount();

    const described = mountWithVuetify(FrAvatar, { props: { image: '/a.png', alt: 'Ada' } });
    expect(described.findComponent(VImg).props('alt')).toBe('Ada');
  });

  it('shows the default slot in place of the image, icon and text', () => {
    const wrapper = mountWithVuetify(FrAvatar, {
      props: { image: '/plot.png', icon: 'mdi-sprout', text: 'EH' },
      slots: { default: () => h('strong', { class: 'mine' }, 'VH') },
    });

    expect(wrapper.find('.mine').text()).toBe('VH');
    expect(wrapper.findComponent(VImg).exists()).toBe(false);
    expect(wrapper.findComponent(VIcon).exists()).toBe(false);
  });

  it.each([
    ['primary', 'primary'],
    ['danger', 'error'],
    ['teal', 'teal'],
    ['neutral', 'surface-variant'],
  ])('fills with %s as Vuetify %s', (color, vuetifyColor) => {
    const avatar = mountWithVuetify(FrAvatar, { props: { color } }).findComponent(VAvatar);

    expect(avatar.props('color')).toBe(vuetifyColor);
  });

  it.each([
    [40, 'width: 40px'],
    ['8', 'width: 8px'],
  ] as const)('takes a size in pixels (%s)', (size, style) => {
    const wrapper = mountWithVuetify(FrAvatar, { props: { size } });

    expect(wrapper.attributes('style')).toContain(style);
  });

  it('takes a named size', () => {
    const wrapper = mountWithVuetify(FrAvatar, { props: { size: 'x-large' } });

    expect(wrapper.classes()).toContain('v-avatar--size-x-large');
  });

  it('is a rounded square with square, whatever rounded the caller passes', () => {
    const square = mountWithVuetify(FrAvatar, { props: { square: true } });
    expect(square.classes()).toContain('rounded-lg');
    square.unmount();

    const circle = mountWithVuetify(FrAvatar, { attrs: { rounded: '0' } });
    expect(circle.findComponent(VAvatar).props('rounded')).toBeUndefined();
  });

  it('no longer adds a badge', () => {
    const wrapper = mountWithVuetify(FrAvatar, {
      attrs: { badge: true },
      slots: { badge: () => '3' },
    });

    expect(wrapper.find('.v-avatar__badge').exists()).toBe(false);
    expect(wrapper.text()).not.toContain('3');
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrAvatar, {
      attrs: { class: 'plot-avatar', 'data-test': 'avatar', id: 'plot', 'aria-hidden': 'true' },
    });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-avatar', 'plot-avatar']));
    expect(wrapper.attributes()).toMatchObject({
      'data-test': 'avatar',
      id: 'plot',
      'aria-hidden': 'true',
    });
  });
});

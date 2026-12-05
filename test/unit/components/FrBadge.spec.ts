import { h } from 'vue';
import { VBadge } from 'vuetify/components';
import { FrBadge } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

function mountBadge(
  props: Record<string, unknown> = {},
  options: { attrs?: Record<string, unknown>; wraps?: boolean } = {},
) {
  return mountWithVuetify(FrBadge, {
    props,
    attrs: options.attrs,
    slots: options.wraps === false ? {} : { default: () => h('span', { class: 'bell' }, 'Bell') },
  } as never);
}

/** The badge itself, if it shows: VBadge keeps it in the page with display none when hidden */
const badge = (wrapper: ReturnType<typeof mountBadge>) => {
  const found = wrapper.find('.v-badge__badge');
  return found.exists() && found.attributes('style')?.includes('display: none') !== true
    ? found
    : undefined;
};

describe('FrBadge', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VBadge, marked fr-badge, around what it wraps', () => {
    const wrapper = mountBadge({ content: 3 });

    expect(wrapper.findAllComponents(VBadge)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-badge', 'fr-badge']));
    expect(wrapper.find('.bell').text()).toBe('Bell');
    expect(wrapper.classes()).not.toContain('v-badge--inline');
  });

  it('shows its content, read out as that content, in danger by default', () => {
    const wrapper = mountBadge({ content: 3 });

    expect(badge(wrapper)?.text()).toBe('3');
    expect(badge(wrapper)?.attributes('aria-label')).toBe('3');
    expect(wrapper.findComponent(VBadge).props('color')).toBe('error');
  });

  it('shows short text', () => {
    expect(badge(mountBadge({ content: 'new' }))?.text()).toBe('new');
  });

  it.each([0, null, ''])('hides itself for %j content', (content) => {
    expect(badge(mountBadge({ content }))).toBeUndefined();
  });

  it('hides itself without content', () => {
    expect(badge(mountBadge())).toBeUndefined();
  });

  it('shows a count above max as max+, and reads it out so', () => {
    const wrapper = mountBadge({ content: 120, max: 99 });

    expect(badge(wrapper)?.text()).toBe('99+');
    expect(badge(wrapper)?.attributes('aria-label')).toBe('99+');
    expect(badge(mountBadge({ content: 99, max: 99 }))?.text()).toBe('99');
  });

  it('is a dot without content, even for no content at all', () => {
    const wrapper = mountBadge({ dot: true, content: 0 });

    expect(badge(wrapper)?.text()).toBe('');
    expect(wrapper.classes()).toContain('v-badge--dot');
  });

  it("reads out the label in place of the content, or Vuetify's word for a bare dot", () => {
    expect(badge(mountBadge({ content: 3, label: '3 unread' }))?.attributes('aria-label')).toBe(
      '3 unread',
    );
    expect(badge(mountBadge({ dot: true }))?.attributes('aria-label')).toBe('Badge');
  });

  it('hides whatever its content when hidden', () => {
    expect(badge(mountBadge({ content: 3, hidden: true }))).toBeUndefined();
    expect(badge(mountBadge({ dot: true, hidden: true }))).toBeUndefined();
  });

  it.each([
    ['primary', 'primary'],
    ['teal', 'teal'],
  ])('takes the colour %s as Vuetify %s', (color, vuetifyColor) => {
    const wrapper = mountBadge({ content: 3, color });

    expect(wrapper.findComponent(VBadge).props('color')).toBe(vuetifyColor);
  });

  it('pulses with pulse', () => {
    expect(mountBadge({ content: 3 }).classes()).not.toContain('fr-badge--pulse');
    expect(mountBadge({ content: 3, pulse: true }).classes()).toContain('fr-badge--pulse');
  });

  it('sits inline when it wraps nothing', () => {
    const wrapper = mountBadge({ content: 3 }, { wraps: false });

    expect(wrapper.classes()).toContain('v-badge--inline');
  });

  it('no longer fills its badge from a badge slot', () => {
    const wrapper = mountWithVuetify(FrBadge, {
      props: { content: 3 },
      slots: { badge: () => h('b', { class: 'mine' }, 'new') },
    });

    expect(wrapper.find('.mine').exists()).toBe(false);
    expect(badge(wrapper)?.text()).toBe('3');
  });

  it("passes through attributes and classes, keeping its own content over a caller's", () => {
    const wrapper = mountBadge(
      { content: 3 },
      { attrs: { class: 'mine', id: 'inbox', location: 'bottom start', modelValue: false } },
    );

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-badge', 'mine']));
    expect(wrapper.attributes('id')).toBe('inbox');
    expect(wrapper.findComponent(VBadge).props('location')).toBe('bottom start');
    expect(badge(wrapper)?.text()).toBe('3');
  });
});

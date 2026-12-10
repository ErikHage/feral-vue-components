import { h } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';
import { VListItem } from 'vuetify/components';
import { FrList, FrListItem, type FrListItemScope } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrListItem', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one compact VListItem, marked fr-list-item', () => {
    const wrapper = mountWithVuetify(FrListItem, { props: { title: 'Basil' } });

    expect(wrapper.findAllComponents(VListItem)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-list-item', 'fr-list-item', 'v-list-item--density-compact']),
    );
  });

  it('shows its title and subtitle props without slots', () => {
    const wrapper = mountWithVuetify(FrListItem, {
      props: { title: 'Recurrence', subtitle: 'Every 3 days' },
    });

    expect(wrapper.find('.v-list-item-title').text()).toBe('Recurrence');
    expect(wrapper.find('.v-list-item-subtitle').text()).toBe('Every 3 days');
  });

  it('draws no empty areas for slots or props it was not given', () => {
    const wrapper = mountWithVuetify(FrListItem, { props: { title: 'Basil' } });

    expect(wrapper.find('.v-list-item__prepend').exists()).toBe(false);
    expect(wrapper.find('.v-list-item__append').exists()).toBe(false);
    expect(wrapper.find('.v-list-item-subtitle').exists()).toBe(false);
  });

  it('shows the title and subtitle slots in place of the props, given their values', () => {
    const wrapper = mountWithVuetify(FrListItem, {
      props: { title: 'Basil', subtitle: 'Herb' },
      slots: {
        title: ({ title }: { title?: unknown }) => h('s', { class: 'mine' }, String(title)),
        subtitle: ({ subtitle }: { subtitle?: unknown }) => h('em', `${subtitle} (removed)`),
      },
    });

    expect(wrapper.find('.v-list-item-title s.mine').text()).toBe('Basil');
    expect(wrapper.find('.v-list-item-subtitle em').text()).toBe('Herb (removed)');
  });

  it('shows its icon at the start', () => {
    const wrapper = mountWithVuetify(FrListItem, {
      props: { title: 'Logout', icon: 'mdi-logout' },
    });

    expect(wrapper.find('.v-list-item__prepend .mdi-logout').exists()).toBe(true);
  });

  it('shows the prepend slot in place of its icon', () => {
    const wrapper = mountWithVuetify(FrListItem, {
      props: { title: 'Planted', icon: 'mdi-sprout' },
      slots: { prepend: () => h('i', { class: 'dot' }) },
    });

    expect(wrapper.find('.v-list-item__prepend .dot').exists()).toBe(true);
    expect(wrapper.find('.mdi-sprout').exists()).toBe(false);
  });

  it.each([12, 'Weekly'])('shows its detail, %s, quietly at the end', (detail) => {
    const wrapper = mountWithVuetify(FrListItem, { props: { title: 'Planted', detail } });

    const shown = wrapper.find('.v-list-item__append .fr-list-item__detail');
    expect(shown.text()).toBe(String(detail));
    expect(shown.classes()).toEqual(
      expect.arrayContaining(['text-body-small', 'text-medium-emphasis']),
    );
  });

  it('shows the append slot in place of its detail', () => {
    const wrapper = mountWithVuetify(FrListItem, {
      props: { title: 'Planted', detail: 12 },
      slots: { append: () => h('span', { class: 'count' }, '13') },
    });

    expect(wrapper.find('.v-list-item__append .count').text()).toBe('13');
    expect(wrapper.find('.fr-list-item__detail').exists()).toBe(false);
  });

  it('puts the default slot under the title', () => {
    const wrapper = mountWithVuetify(FrListItem, {
      props: { title: 'Planted' },
      slots: { default: () => h('p', { class: 'body' }, '3 beds') },
    });

    expect(wrapper.find('.v-list-item__content .body').text()).toBe('3 beds');
  });

  it("gives the slots the row's state", () => {
    const wrapper = mountWithVuetify(FrListItem, {
      props: { title: 'Garden', active: true },
      slots: {
        append: ({ isActive, isSelected }: FrListItemScope) =>
          h('span', { class: 'state' }, `${isActive} ${isSelected}`),
      },
    });

    expect(wrapper.find('.state').text()).toBe('true false');
  });

  it('marks an active row as current', () => {
    const wrapper = mountWithVuetify(FrListItem, { props: { title: 'Garden', active: true } });

    expect(wrapper.classes()).toContain('v-list-item--active');
    expect(wrapper.attributes('aria-current')).toBe('true');
  });

  it('is not current unless active', () => {
    const wrapper = mountWithVuetify(FrListItem, { props: { title: 'Garden' } });

    expect(wrapper.attributes('aria-current')).toBeUndefined();
  });

  it('disables the row', () => {
    const wrapper = mountWithVuetify(FrListItem, { props: { title: 'Rotate', disabled: true } });

    expect(wrapper.classes()).toContain('v-list-item--disabled');
  });

  it('reports a click, as a clickable row', async () => {
    const onClick = vi.fn();
    const wrapper = mountWithVuetify(FrListItem, { props: { title: 'Basil' }, attrs: { onClick } });

    await wrapper.trigger('click');

    expect(onClick).toHaveBeenCalledOnce();
    expect(wrapper.classes()).toContain('v-list-item--link');
  });

  describe('with href', () => {
    it('is a link opening in the same tab', () => {
      const wrapper = mountWithVuetify(FrListItem, {
        props: { title: 'Docs', href: 'https://example.com' },
      });

      expect(wrapper.element.tagName).toBe('A');
      expect(wrapper.attributes('href')).toBe('https://example.com');
      expect(wrapper.attributes('target')).toBeUndefined();
      expect(wrapper.attributes('rel')).toBeUndefined();
    });

    it('opens a new tab safely with target _blank', () => {
      const wrapper = mountWithVuetify(FrListItem, {
        props: { title: 'Docs', href: 'https://example.com', target: '_blank' },
      });

      expect(wrapper.attributes('target')).toBe('_blank');
      expect(wrapper.attributes('rel')).toBe('noopener noreferrer');
    });
  });

  it('is a router link with to', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: ['/', '/plots'].map((path) => ({ path, component: { render: () => null } })),
    });
    await router.push('/');
    const wrapper = mountWithVuetify(FrListItem, {
      props: { title: 'Plots', to: '/plots' },
      global: { plugins: [router] },
    });

    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('/plots');

    await wrapper.trigger('click');
    await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/plots'));
  });

  describe('highlighted', () => {
    it('tints the row and marks its edge', () => {
      const wrapper = mountWithVuetify(FrListItem, { props: { title: 'New', highlighted: true } });

      expect(wrapper.classes()).toEqual(
        expect.arrayContaining(['fr-list-item--edged', 'fr-list-item--highlighted']),
      );
    });

    it('keeps the edge but not the tint when false', () => {
      const wrapper = mountWithVuetify(FrListItem, {
        props: { title: 'Read', highlighted: false },
      });

      expect(wrapper.classes()).toContain('fr-list-item--edged');
      expect(wrapper.classes()).not.toContain('fr-list-item--highlighted');
    });

    it('has no edge when unset', () => {
      const wrapper = mountWithVuetify(FrListItem, { props: { title: 'Read' } });

      expect(wrapper.classes()).not.toContain('fr-list-item--edged');
    });
  });

  it('dims the row', () => {
    const wrapper = mountWithVuetify(FrListItem, { props: { title: 'Done', dimmed: true } });

    expect(wrapper.classes()).toContain('fr-list-item--dimmed');
  });

  it.each([
    ['none', 'pa-0'],
    ['x-small', 'pa-3'],
    ['small', 'pa-3'],
    ['medium', 'pa-4'],
    ['large', 'pa-6'],
  ] as const)('pads its content with padding="%s"', (padding, expected) => {
    const wrapper = mountWithVuetify(FrListItem, { props: { title: 'Basil', padding } });

    expect(wrapper.classes()).toContain(expected);
  });

  it('rejects an unknown padding', () => {
    mountWithVuetify(FrListItem, { props: { title: 'Basil', padding: 'huge' as 'none' } });

    expect(String(warn.mock.calls[0]?.[0])).toContain(
      'custom validator check failed for prop "padding"',
    );
    warn.mockReset();
  });

  it("keeps compact over the caller's density, and passes other VListItem props on", () => {
    const wrapper = mountWithVuetify(FrListItem, {
      props: { title: 'Basil' },
      attrs: { density: 'comfortable', rounded: 'lg', value: 'basil' },
    });

    expect(wrapper.findComponent(VListItem).props()).toMatchObject({
      density: 'compact',
      rounded: 'lg',
      value: 'basil',
    });
  });

  it('sits in an FrList as a written row', () => {
    const wrapper = mountWithVuetify(FrList, {
      slots: { default: () => [h(FrListItem, { title: 'Basil' })] },
    });

    expect(wrapper.find('.fr-list .fr-list-item').text()).toBe('Basil');
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrListItem, {
      props: { title: 'Basil' },
      attrs: { class: 'mb-1', 'data-test': 'row' },
    });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-list-item', 'fr-list-item', 'mb-1']),
    );
    expect(wrapper.attributes('data-test')).toBe('row');
  });
});

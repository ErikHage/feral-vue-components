import { flushPromises } from '@vue/test-utils';
import { h, nextTick, type Ref } from 'vue';
import { VMenu } from 'vuetify/components';
import { FrMenu, type FrMenuActivatorScope, type FrMenuItem } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const items: FrMenuItem[] = [
  { value: 'turn', label: 'Rotate', icon: 'mdi-rotate-right' },
  { divider: true },
  { value: 'remove', label: 'Remove', detail: 'Del' },
  { value: 'copy', label: 'Copy', disabled: true },
];

const activator = ({ props: activatorProps, isActive }: FrMenuActivatorScope) =>
  h('button', { class: 'open', ...activatorProps }, isActive ? 'Close' : 'Actions');

/** A menu opened by a button, its content a panel of actions. It renders in an overlay on body */
function mountMenu(props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) {
  return mountWithVuetify(FrMenu, {
    props: props as never,
    attrs,
    slots: {
      activator,
      default: ({ isActive }: { isActive: Ref<boolean> }) =>
        h('div', { class: 'actions' }, [
          h('button', { class: 'edit' }, 'Edit'),
          h('span', { class: 'state' }, String(isActive.value)),
          h('button', { class: 'dismiss', onClick: () => (isActive.value = false) }, 'Dismiss'),
        ]),
    },
    attachTo: document.body,
  });
}

/** A menu showing `items`, open */
async function mountList(props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) {
  const wrapper = mountWithVuetify(FrMenu, {
    props: { modelValue: true, items, ...props } as never,
    attrs,
    slots: { activator },
    attachTo: document.body,
  });
  await nextTick();
  return wrapper;
}

const content = () => document.querySelector('.v-overlay-container .fr-menu .actions');
const menu = () => document.querySelector('.v-overlay-container .v-menu');
const rows = () => [...document.querySelectorAll('.v-overlay-container .fr-menu .fr-list-item')];

describe('FrMenu', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    document.body.innerHTML = '';
  });

  it('renders exactly one VMenu, marked fr-menu', async () => {
    const wrapper = mountMenu({ modelValue: true });
    await nextTick();

    expect(wrapper.findAllComponents(VMenu)).toHaveLength(1);
    expect(menu()?.classList).toContain('fr-menu');
  });

  it('renders the activator, with the props that open the menu', () => {
    const wrapper = mountMenu();

    expect(wrapper.find('.open').text()).toBe('Actions');
    expect(wrapper.find('.open').attributes('aria-expanded')).toBe('false');
    expect(content()).toBeNull();
  });

  it('opens on a click of its activator, showing the default slot given isActive', async () => {
    const wrapper = mountMenu();

    await wrapper.find('.open').trigger('click');
    await nextTick();

    expect(content()?.querySelector('.state')?.textContent).toBe('true');
    expect(wrapper.find('.open').text()).toBe('Close');
    expect(wrapper.find('.open').attributes('aria-expanded')).toBe('true');
  });

  it('closes when its content is clicked, and reports it through v-model', async () => {
    const onUpdate = vi.fn();
    const wrapper = mountMenu({ modelValue: true, 'onUpdate:modelValue': onUpdate });
    await nextTick();

    (content()?.querySelector('.edit') as HTMLElement).click();
    await flushPromises();

    expect(onUpdate).toHaveBeenLastCalledWith(false);
    wrapper.unmount();
  });

  it('stays open when its content is clicked with keep-open', async () => {
    const onUpdate = vi.fn();
    mountMenu({ modelValue: true, keepOpen: true, 'onUpdate:modelValue': onUpdate });
    await nextTick();

    (content()?.querySelector('.edit') as HTMLElement).click();
    await flushPromises();

    expect(onUpdate).not.toHaveBeenCalled();
  });

  it("lets its content close it through the default slot's isActive", async () => {
    const onUpdate = vi.fn();
    mountMenu({ modelValue: true, keepOpen: true, 'onUpdate:modelValue': onUpdate });
    await nextTick();

    (content()?.querySelector('.dismiss') as HTMLElement).click();
    await flushPromises();

    expect(onUpdate).toHaveBeenLastCalledWith(false);
  });

  it('opens below its activator, aligned to its start, unless given a location', () => {
    expect(mountMenu().findComponent(VMenu).props('location')).toBe('bottom start');
    expect(mountMenu({ location: 'top-end' }).findComponent(VMenu).props('location')).toBe(
      'top end',
    );
    expect(mountMenu({ location: 'right' }).findComponent(VMenu).props('location')).toBe('right');
  });

  it('rejects an unknown location', () => {
    mountMenu({ location: 'end' });

    expect(String(warn.mock.calls[0]?.[0])).toContain(
      'custom validator check failed for prop "location"',
    );
    warn.mockReset();
  });

  it('opens at a position on the page', () => {
    const wrapper = mountMenu({ position: { x: 120, y: 80 } });

    expect(wrapper.findComponent(VMenu).props('target')).toEqual([120, 80]);
  });

  it("passes a caller's target on without a position", () => {
    const wrapper = mountMenu({}, { target: 'parent' });

    expect(wrapper.findComponent(VMenu).props('target')).toBe('parent');
  });

  it('leaves v-model unbound unless given, so the activator opens it', () => {
    const wrapper = mountMenu();

    expect(wrapper.findComponent(VMenu).vm.$.vnode.props).not.toHaveProperty('modelValue');
  });

  describe('with items', () => {
    it('shows a nav list of its items, with a divider between groups', async () => {
      await mountList();

      const list = document.querySelector('.v-overlay-container .fr-menu .fr-list');
      expect(list?.classList).toContain('v-list--nav');
      expect(rows().map((row) => row.textContent?.trim())).toEqual(['Rotate', 'RemoveDel', 'Copy']);
      expect(list?.querySelector('.fr-divider')?.classList).toContain('my-1');
    });

    it('shows each item’s icon and detail', async () => {
      await mountList();

      expect(rows()[0]?.querySelector('.mdi-rotate-right')).not.toBeNull();
      expect(rows()[1]?.querySelector('.fr-list-item__detail')?.textContent?.trim()).toBe('Del');
    });

    it('emits select with the value of the item chosen', async () => {
      const wrapper = await mountList();

      (rows()[1] as HTMLElement).click();
      await flushPromises();

      expect(wrapper.emitted('select')).toEqual([['remove']]);
    });

    it('disables an item', async () => {
      await mountList();

      expect(rows()[2]?.classList).toContain('v-list-item--disabled');
    });

    it('marks the selected item as current', async () => {
      await mountList({ selected: 'remove' });

      expect(rows().map((row) => row.getAttribute('aria-current'))).toEqual([null, 'true', null]);
      expect(rows()[1]?.classList).toContain('v-list-item--active');
    });

    it('gives each item an id from id-prefix and its value', async () => {
      await mountList({ idPrefix: 'plot-' });

      expect(rows().map((row) => row.id)).toEqual(['plot-turn', 'plot-remove', 'plot-copy']);
    });

    it('gives the items no ids without id-prefix', async () => {
      await mountList();

      expect(rows().map((row) => row.getAttribute('id'))).toEqual([null, null, null]);
    });

    it('sets the least width of the list', async () => {
      await mountList({ width: 240 });

      const list = document.querySelector('.v-overlay-container .fr-menu .fr-list') as HTMLElement;
      expect(list.style.minWidth).toBe('240px');
    });

    it('shows the default slot in place of the items', async () => {
      mountWithVuetify(FrMenu, {
        props: { modelValue: true, items },
        slots: { default: () => h('p', { class: 'mine' }, 'Mine') },
        attachTo: document.body,
      });
      await nextTick();

      expect(document.querySelector('.v-overlay-container .fr-menu .mine')).not.toBeNull();
      expect(rows()).toHaveLength(0);
    });
  });

  it("passes VMenu's other props on, untyped", () => {
    const wrapper = mountMenu({}, { openOnHover: true, offset: 8 });

    expect(wrapper.findComponent(VMenu).props()).toMatchObject({ openOnHover: true, offset: 8 });
  });

  it('passes classes on to the menu', async () => {
    mountMenu({ modelValue: true }, { class: 'plot-actions' });
    await nextTick();

    expect(menu()?.classList).toContain('plot-actions');
  });
});

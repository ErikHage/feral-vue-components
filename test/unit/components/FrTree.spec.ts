import { flushPromises } from '@vue/test-utils';
import { VTreeview } from 'vuetify/components';
import { FrTree } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const items = [
  {
    id: 1,
    title: 'North bed',
    children: [
      { id: 11, title: 'Row 1', children: [{ id: 111, title: 'Tomatoes' }] },
      { id: 12, title: 'Basil' },
    ],
  },
  { id: 2, title: 'Greenhouse' },
];

function mountTree(props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) {
  return mountWithVuetify(FrTree, { props: { items, ...props }, attrs } as never);
}

// A shut branch's children are rendered too, hidden: only the rows on show count
const shownRows = (wrapper: ReturnType<typeof mountTree>) =>
  wrapper
    .findAll('.v-treeview-item')
    .filter((row) => !row.element.closest('[style*="display: none"]'));
const rows = (wrapper: ReturnType<typeof mountTree>) =>
  shownRows(wrapper).map((row) => row.find('.v-list-item-title').text());
const row = (wrapper: ReturnType<typeof mountTree>, title: string) =>
  shownRows(wrapper).find((found) => found.find('.v-list-item-title').text() === title)!;
const current = (wrapper: ReturnType<typeof mountTree>) =>
  shownRows(wrapper)
    .filter((found) => found.classes('v-list-item--active'))
    .map((found) => found.find('.v-list-item-title').text());

describe('FrTree', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
    // VListItem scrolls a row into view as it becomes current; jsdom has no scrollIntoView
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    delete (Element.prototype as Partial<Element>).scrollIntoView;
  });

  it('renders one activatable, mandatory VTreeview in primary, marked fr-tree', () => {
    const wrapper = mountTree();

    expect(wrapper.findAllComponents(VTreeview)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-treeview', 'fr-tree']));
    expect(wrapper.findComponent(VTreeview).props()).toMatchObject({
      activatable: true,
      mandatory: true,
      color: 'primary',
    });
  });

  // One tree at a time: two live in one document make Vuetify warn of duplicate IDs
  it('has standard rows by default, and compact rows with size="small"', () => {
    const plain = mountTree();
    expect(plain.classes()).toContain('v-list--density-default');
    plain.unmount();

    const small = mountTree({ size: 'small' });
    expect(small.classes()).toContain('v-list--density-compact');
  });

  it('shows the top rows, with no current item, until one is picked', () => {
    const wrapper = mountTree();

    expect(rows(wrapper)).toEqual(['North bed', 'Greenhouse']);
    expect(current(wrapper)).toEqual([]);
  });

  it("reads each item's value from id by default", async () => {
    const onUpdate = vi.fn();
    const wrapper = mountTree({ 'onUpdate:modelValue': onUpdate });

    await row(wrapper, 'Greenhouse').trigger('click');

    expect(onUpdate).toHaveBeenLastCalledWith(2);
  });

  it.each(['itemLabel', 'itemTitle'])(
    'reads labels (as %s), values and children under the keys it is given',
    async (labelKey) => {
      const onUpdate = vi.fn();
      const wrapper = mountTree({
        items: [{ key: 'bed', name: 'North bed', rows: [{ key: 'row', name: 'Row 1' }] }],
        [labelKey]: 'name',
        itemValue: 'key',
        itemChildren: 'rows',
        modelValue: 'row',
        'onUpdate:modelValue': onUpdate,
      });

      expect(rows(wrapper)).toEqual(['North bed', 'Row 1']);
      expect(current(wrapper)).toEqual(['Row 1']);

      // A branch's row takes clicks only once VTreeviewItem has its VListItem, a tick after mount
      await flushPromises();
      await row(wrapper, 'North bed').trigger('click');

      expect(onUpdate).toHaveBeenLastCalledWith('bed');
    },
  );

  it('opens the branches above a current item it is given, so it shows', () => {
    const wrapper = mountTree({ modelValue: 111 });

    expect(rows(wrapper)).toEqual(['North bed', 'Row 1', 'Tomatoes', 'Basil', 'Greenhouse']);
    expect(current(wrapper)).toEqual(['Tomatoes']);
  });

  it('opens them when v-model or the items change from outside, keeping open ones open', async () => {
    const wrapper = mountTree({ items: [], modelValue: 12 });
    expect(rows(wrapper)).toEqual([]);

    await wrapper.setProps({ items } as never);
    expect(rows(wrapper)).toEqual(['North bed', 'Row 1', 'Basil', 'Greenhouse']);

    await wrapper.setProps({ modelValue: 111 } as never);
    expect(rows(wrapper)).toEqual(['North bed', 'Row 1', 'Tomatoes', 'Basil', 'Greenhouse']);

    // Already open: nothing more to open
    await wrapper.setProps({ modelValue: 11 } as never);
    expect(current(wrapper)).toEqual(['Row 1']);
  });

  it('opens nothing for a value that no item has, or for none', async () => {
    const wrapper = mountTree({ modelValue: 99 });
    expect(rows(wrapper)).toEqual(['North bed', 'Greenhouse']);
    expect(current(wrapper)).toEqual([]);

    await wrapper.setProps({ modelValue: null } as never);
    expect(current(wrapper)).toEqual([]);
  });

  it('makes a clicked item current through v-model, and keeps it when clicked again', async () => {
    const onUpdate = vi.fn();
    const wrapper = mountTree({ modelValue: 2, 'onUpdate:modelValue': onUpdate });

    await row(wrapper, 'Greenhouse').trigger('click');
    expect(onUpdate).not.toHaveBeenCalledWith(null);
    expect(current(wrapper)).toEqual(['Greenhouse']);

    await row(wrapper, 'North bed').trigger('click');
    expect(onUpdate).toHaveBeenLastCalledWith(1);
  });

  // Mandatory stops a click from clearing it; this covers VTreeview reporting none anyway
  it('reports null when VTreeview reports no current item', () => {
    const onUpdate = vi.fn();
    const wrapper = mountTree({ modelValue: 2, 'onUpdate:modelValue': onUpdate });

    wrapper.findComponent(VTreeview).vm.$emit('update:activated', []);

    expect(onUpdate).toHaveBeenLastCalledWith(null);
  });

  it('keeps its own current item without v-model', async () => {
    const wrapper = mountTree();

    await row(wrapper, 'Greenhouse').trigger('click');

    expect(current(wrapper)).toEqual(['Greenhouse']);
  });

  it('opens a branch by its arrow without making it current', async () => {
    const onUpdate = vi.fn();
    const wrapper = mountTree({ 'onUpdate:modelValue': onUpdate });

    await row(wrapper, 'North bed').find('.v-btn').trigger('click');

    expect(rows(wrapper)).toEqual(['North bed', 'Row 1', 'Basil', 'Greenhouse']);
    expect(onUpdate).not.toHaveBeenCalled();
  });

  it('names the tree with label, and passes through attributes and classes', () => {
    const wrapper = mountTree({ label: 'Plots' }, { id: 'plots', class: 'mb-4' });

    expect(wrapper.attributes('aria-label')).toBe('Plots');
    expect(wrapper.attributes('id')).toBe('plots');
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-tree', 'mb-4']));
  });

  it('has no accessible name without a label', () => {
    expect(mountTree().attributes('aria-label')).toBeUndefined();
  });
});

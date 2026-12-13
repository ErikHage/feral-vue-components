import { h, nextTick } from 'vue';
import { VDataTable } from 'vuetify/components';
import { FrDataTable, type FrDataTableCellScope, type FrDataTableColumn } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const columns: FrDataTableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'family', label: 'Family' },
];
const plants = [
  { id: 1, name: 'Tomato', family: 'Nightshade' },
  { id: 2, name: 'Basil', family: 'Mint' },
];
type Plant = (typeof plants)[number];

/** The text of each body cell, row by row */
function cells(wrapper: ReturnType<typeof mountWithVuetify>): string[][] {
  return wrapper.findAll('tbody tr').map((row) => row.findAll('td').map((cell) => cell.text()));
}

/** Plants enough to need more than one page of 10 */
const many = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  name: `Plant ${String(index + 1).padStart(2, '0')}`,
  family: 'Mint',
}));

describe('FrDataTable', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one compact VDataTable that highlights rows, marked fr-data-table', () => {
    const wrapper = mountWithVuetify(FrDataTable, { props: { columns, items: plants } });

    expect(wrapper.findAllComponents(VDataTable)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-data-table', 'fr-data-table', 'v-table--hover']),
    );
    expect(wrapper.findComponent(VDataTable).props('density')).toBe('compact');
  });

  it('spaces its rows out with size="large"', () => {
    const wrapper = mountWithVuetify(FrDataTable, {
      props: { columns, items: plants, size: 'large' },
    });

    expect(wrapper.findComponent(VDataTable).props('density')).toBe('comfortable');
  });

  it("keeps its look over the caller's density and hover", () => {
    const wrapper = mountWithVuetify(FrDataTable, {
      props: { columns, items: plants },
      attrs: { density: 'default', hover: false },
    });

    expect(wrapper.findComponent(VDataTable).props()).toMatchObject({
      density: 'compact',
      hover: true,
    });
  });

  it('renders the items under the column labels', () => {
    const wrapper = mountWithVuetify(FrDataTable, { props: { columns, items: plants } });

    expect(wrapper.findAll('thead th').map((th) => th.text())).toEqual(['Name', 'Family']);
    expect(cells(wrapper)).toEqual([
      ['Tomato', 'Nightshade'],
      ['Basil', 'Mint'],
    ]);
  });

  it("sets a column's width and alignment", () => {
    const wrapper = mountWithVuetify(FrDataTable, {
      props: {
        columns: [{ key: 'name', label: 'Name', width: 200, align: 'end' }],
        items: plants,
      },
    });

    const th = wrapper.get('thead th');
    expect(th.attributes('style')).toContain('width: 200px');
    expect(th.classes()).toContain('v-data-table-column--align-end');
  });

  it('tells the rows apart by id, or by item-value', () => {
    const byId = mountWithVuetify(FrDataTable, { props: { columns, items: plants } });
    const byName = mountWithVuetify(FrDataTable, {
      props: { columns, items: plants, itemValue: 'name' },
    });

    expect(byId.findComponent(VDataTable).props('itemValue')).toBe('id');
    expect(byName.findComponent(VDataTable).props('itemValue')).toBe('name');
  });

  it("fills a column's cells from its cell slot, given the caller's item", () => {
    const wrapper = mountWithVuetify(FrDataTable, {
      props: { columns, items: plants },
      slots: {
        // Mounted directly, the item type isn't inferred, so the slot sees unknown
        'cell.family': ({ item }: FrDataTableCellScope<unknown>) =>
          h('b', `${(item as Plant).family}/${(item as Plant).name}`),
      },
    });

    expect(cells(wrapper)).toEqual([
      ['Tomato', 'Nightshade/Tomato'],
      ['Basil', 'Mint/Basil'],
    ]);
  });

  it('fills a cell for a column with no value of its own', () => {
    const wrapper = mountWithVuetify(FrDataTable, {
      props: {
        columns: [...columns, { key: 'actions', label: '', sortable: false }],
        items: plants,
      },
      slots: { 'cell.actions': () => h('button', 'Edit') },
    });

    expect(cells(wrapper)[0]).toEqual(['Tomato', 'Nightshade', 'Edit']);
  });

  describe('sorting', () => {
    it('sorts by sort-by first, and says so on the heading', () => {
      const wrapper = mountWithVuetify(FrDataTable, {
        props: { columns, items: plants, sortBy: { key: 'name', order: 'asc' } },
      });

      expect(cells(wrapper).map((row) => row[0])).toEqual(['Basil', 'Tomato']);
      expect(wrapper.findAll('thead th').map((th) => th.attributes('aria-sort'))).toEqual([
        'ascending',
        'none',
      ]);
    });

    it('sorts descending', () => {
      const wrapper = mountWithVuetify(FrDataTable, {
        props: { columns, items: plants, sortBy: { key: 'family', order: 'desc' } },
      });

      expect(cells(wrapper).map((row) => row[1])).toEqual(['Nightshade', 'Mint']);
      expect(wrapper.findAll('thead th')[1]?.attributes('aria-sort')).toBe('descending');
    });

    it('sorts by a heading clicked, and updates aria-sort', async () => {
      const wrapper = mountWithVuetify(FrDataTable, { props: { columns, items: plants } });

      await wrapper.findAll('thead th')[0]?.trigger('click');

      expect(cells(wrapper).map((row) => row[0])).toEqual(['Basil', 'Tomato']);
      expect(wrapper.findAll('thead th')[0]?.attributes('aria-sort')).toBe('ascending');
    });

    it('gives a column that is not sortable no aria-sort', () => {
      const wrapper = mountWithVuetify(FrDataTable, {
        props: { columns: [{ key: 'name', label: 'Name', sortable: false }], items: plants },
      });

      expect(wrapper.get('thead th').attributes('aria-sort')).toBeUndefined();
      expect(wrapper.get('thead th').classes()).not.toContain('v-data-table__th--sortable');
    });
  });

  describe('paging', () => {
    it('shows 10 rows a page, with the footer, when they do not fit on one', () => {
      const wrapper = mountWithVuetify(FrDataTable, { props: { columns, items: many } });

      expect(wrapper.findAll('tbody tr')).toHaveLength(10);
      expect(wrapper.find('.fr-data-table__footer > .v-data-table-footer').exists()).toBe(true);
    });

    it("passes the caller's footer settings on to the footer", () => {
      const wrapper = mountWithVuetify(FrDataTable, {
        props: { columns, items: many },
        attrs: { 'items-per-page-text': 'Plants a page', pageText: '{0}-{1} from {2}' },
      });
      const footer = wrapper.get('.fr-data-table__footer');

      expect(footer.text()).toContain('Plants a page');
      expect(footer.text()).toContain('1-10 from 12');
    });

    it('turns to the next page from the footer', async () => {
      const wrapper = mountWithVuetify(FrDataTable, { props: { columns, items: many } });

      await wrapper.get('.fr-data-table__footer button[aria-label="Next page"]').trigger('click');

      expect(wrapper.findAll('tbody tr')).toHaveLength(2);
    });

    it('hides the footer when the rows fit on one page', () => {
      const wrapper = mountWithVuetify(FrDataTable, {
        props: { columns, items: many.slice(0, 10) },
      });

      expect(wrapper.findAll('tbody tr')).toHaveLength(10);
      expect(wrapper.find('.v-data-table-footer').exists()).toBe(false);
      expect(wrapper.find('.fr-data-table__footer').exists()).toBe(false);
    });

    it('shows page-size rows a page', () => {
      const wrapper = mountWithVuetify(FrDataTable, {
        props: { columns, items: many, pageSize: 5 },
      });

      expect(wrapper.findAll('tbody tr')).toHaveLength(5);
      expect(wrapper.find('.v-data-table-footer').exists()).toBe(true);
    });

    it('shows every row, with no footer, at page-size all', () => {
      const wrapper = mountWithVuetify(FrDataTable, {
        props: { columns, items: many, pageSize: 'all' },
      });

      expect(wrapper.findAll('tbody tr')).toHaveLength(12);
      expect(wrapper.find('.v-data-table-footer').exists()).toBe(false);
    });
  });

  it('shows only the rows that match search', () => {
    const wrapper = mountWithVuetify(FrDataTable, {
      props: { columns, items: plants, search: 'nights' },
    });

    expect(cells(wrapper)).toEqual([['Tomato', 'Nightshade']]);
  });

  describe('without items', () => {
    it("shows Vuetify's text", () => {
      const wrapper = mountWithVuetify(FrDataTable, { props: { columns, items: [] } });

      expect(wrapper.find('tbody').text()).toBe('No data available');
    });

    it('shows empty-text', () => {
      const wrapper = mountWithVuetify(FrDataTable, {
        props: { columns, items: [], emptyText: 'No maps found' },
      });

      expect(wrapper.find('tbody').text()).toBe('No maps found');
    });

    it('shows the empty slot in place of empty-text', () => {
      const wrapper = mountWithVuetify(FrDataTable, {
        props: { columns, emptyText: 'No maps found' },
        slots: { empty: () => h('span', { class: 'empty' }, 'No plants yet') },
      });

      expect(wrapper.find('tbody .empty').text()).toBe('No plants yet');
    });
  });

  it('shows a bar under the headings while loading', () => {
    const wrapper = mountWithVuetify(FrDataTable, {
      props: { columns, items: plants, loading: true },
    });

    expect(wrapper.classes()).toContain('v-data-table--loading');
    expect(wrapper.find('thead .v-progress-linear').exists()).toBe(true);
  });

  describe('label', () => {
    it('names the table for assistive tech', () => {
      const wrapper = mountWithVuetify(FrDataTable, {
        props: { columns, items: plants, label: 'Plants' },
      });

      expect(wrapper.get('table').attributes('aria-label')).toBe('Plants');
    });

    it('follows a change of label, and leaves the table unnamed without one', async () => {
      const wrapper = mountWithVuetify(FrDataTable, {
        props: { columns, items: plants, label: 'Plants' },
      });

      await wrapper.setProps({ label: 'Herbs' });
      expect(wrapper.get('table').attributes('aria-label')).toBe('Herbs');

      await wrapper.setProps({ label: undefined });
      await nextTick();
      expect(wrapper.get('table').attributes('aria-label')).toBeUndefined();
    });
  });

  describe('header bar', () => {
    it('puts top alone in the header bar above the table, with no actions area', () => {
      const wrapper = mountWithVuetify(FrDataTable, {
        props: { columns, items: plants },
        slots: { top: () => h('h3', { class: 'heading' }, 'Plants') },
      });

      const header = wrapper.element.firstElementChild as HTMLElement;
      expect(header.className).toBe('fr-data-table__header d-flex align-center justify-start');
      expect([...header.children].map((c) => c.className)).toEqual(['heading']);
      expect(wrapper.classes()).toContain('v-table--has-top');
    });

    it("shows the title on the left in a card title's type, before top, then the actions", () => {
      const wrapper = mountWithVuetify(FrDataTable, {
        props: { columns, items: plants, title: 'Plants' },
        slots: {
          top: () => h('input', { class: 'search' }),
          actions: () => h('button', 'Add'),
        },
      });

      const header = wrapper.get('.fr-data-table__header');
      expect([...header.element.children].map((c) => c.className)).toEqual([
        'fr-data-table__title text-title-large',
        'search',
        'fr-data-table__actions d-flex align-center ga-2 ms-auto',
      ]);
      expect(header.get('.fr-data-table__title').text()).toBe('Plants');
      expect(wrapper.attributes('title')).toBeUndefined();
    });

    it('is built for the title alone, and not without a title, top or actions', () => {
      const titled = mountWithVuetify(FrDataTable, {
        props: { columns, items: plants, title: 'Plants' },
      });
      const plain = mountWithVuetify(FrDataTable, { props: { columns, items: plants } });

      expect(titled.get('.fr-data-table__header').text()).toBe('Plants');
      expect(plain.find('.fr-data-table__header').exists()).toBe(false);
    });

    it('puts actions on the right without top', () => {
      const wrapper = mountWithVuetify(FrDataTable, {
        props: { columns, items: plants },
        slots: { actions: () => [h('button', 'Add'), h('button', 'Export')] },
      });

      const actions = wrapper.get('.fr-data-table__header .fr-data-table__actions');
      expect(actions.classes()).toContain('ms-auto');
      expect(actions.findAll('button').map((b) => b.text())).toEqual(['Add', 'Export']);
    });
  });

  it("doesn't pass on Vuetify's own slots", () => {
    const wrapper = mountWithVuetify(FrDataTable, {
      props: { columns, items: plants },
      // Not FrDataTable's slots, so its type rejects them; passed anyway to prove they're dropped
      slots: {
        item: () => h('tr', { class: 'custom-row' }, h('td', 'Custom')),
        'item.name': () => h('i', 'Renamed'),
      } as never,
    });

    expect(wrapper.find('.custom-row').exists()).toBe(false);
    expect(cells(wrapper)[0]).toEqual(['Tomato', 'Nightshade']);
  });

  it("passes VDataTable's other props on, untyped", () => {
    const wrapper = mountWithVuetify(FrDataTable, {
      props: { columns, items: plants },
      attrs: { showSelect: true },
    });

    expect(wrapper.find('tbody .v-selection-control').exists()).toBe(true);
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrDataTable, {
      props: { columns },
      attrs: { class: 'mb-6', 'data-test': 'table', id: 'plot' },
    });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-data-table', 'fr-data-table', 'mb-6']),
    );
    expect(wrapper.attributes()).toMatchObject({ 'data-test': 'table', id: 'plot' });
  });
});

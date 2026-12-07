import { DOMWrapper } from '@vue/test-utils';
import { h, nextTick } from 'vue';
import { VTable } from 'vuetify/components';
import { FrSelect, FrSkeleton, FrTable } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

interface Plant {
  plantId: number;
  name: string;
}

const plants: Plant[] = [
  { plantId: 1, name: 'Tomato' },
  { plantId: 2, name: 'Basil' },
];

const markup = () =>
  h('tbody', [
    h('tr', [h('td', 'Tomato'), h('td', '12')]),
    h('tr', [h('td', 'Basil'), h('td', '3')]),
  ]);

const ROW =
  '<template #row="{ item, index }"><tr><td>{{ index }} {{ item.name }}</td></tr></template>';

function mountItems(props: Record<string, unknown> = {}, slots: Record<string, unknown> = {}) {
  return mountWithVuetify(FrTable, {
    props: { items: plants, itemValue: 'plantId' as never, ...props },
    slots: { row: ROW, ...slots },
  });
}

function rowTexts(wrapper: ReturnType<typeof mountItems>) {
  return wrapper.findAll('tbody > tr').map((row) => row.text());
}

describe('FrTable', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    document.body.innerHTML = '';
  });

  describe('as markup', () => {
    it('renders one VTable inside its root, which takes the caller’s attributes', () => {
      const wrapper = mountWithVuetify(FrTable, {
        attrs: { id: 'harvest', class: 'map-layout' },
        slots: { default: markup },
      });

      expect(wrapper.findAllComponents(VTable)).toHaveLength(1);
      expect(wrapper.element.tagName).toBe('DIV');
      expect(wrapper.classes()).toEqual(['fr-table', 'map-layout']);
      expect(wrapper.attributes('id')).toBe('harvest');
      expect(wrapper.find('.v-table').classes()).toContain('fr-table__table');
    });

    it('puts the default slot inside its <table>', () => {
      const wrapper = mountWithVuetify(FrTable, { slots: { default: markup } });

      expect(rowTexts(wrapper)).toEqual(['Tomato12', 'Basil3']);
    });

    it('is compact unless large, which is comfortable', () => {
      const compact = mountWithVuetify(FrTable, { slots: { default: markup } });
      const large = mountWithVuetify(FrTable, {
        props: { size: 'large' },
        slots: { default: markup },
      });

      expect(compact.find('.v-table').classes()).toContain('v-table--density-compact');
      expect(large.find('.v-table').classes()).toContain('v-table--density-comfortable');
    });

    it('names the table with a caption only assistive tech reads, when given a label', () => {
      const labelled = mountWithVuetify(FrTable, {
        props: { label: 'Harvest' },
        slots: { default: markup },
      });
      const plain = mountWithVuetify(FrTable, { slots: { default: markup } });

      const caption = labelled.find('table > caption');
      expect(caption.text()).toBe('Harvest');
      expect(caption.classes()).toContain('d-sr-only');
      expect(plain.find('caption').exists()).toBe(false);
    });
  });

  describe('header bar', () => {
    it('has none without a title, top or actions', () => {
      const wrapper = mountWithVuetify(FrTable, { slots: { default: markup } });

      expect(wrapper.find('.fr-table__header').exists()).toBe(false);
      expect(wrapper.find('.v-table').classes()).not.toContain('v-table--has-top');
    });

    it('puts the title and top on the left, and the actions on the right', () => {
      const wrapper = mountWithVuetify(FrTable, {
        props: { title: 'Plants' },
        slots: {
          default: markup,
          top: () => h('p', { class: 'filter' }, 'Filter'),
          actions: () => h('button', 'Add'),
        },
      });

      const header = wrapper.find('.v-table > .fr-table__header');
      expect(header.find('.fr-table__title').text()).toBe('Plants');
      expect(header.find('.fr-table__title').classes()).toContain('text-title-large');
      expect(header.find('.filter').exists()).toBe(true);
      expect(header.find('.fr-table__actions.ms-auto button').text()).toBe('Add');
    });

    it('shows the actions alone', () => {
      const wrapper = mountWithVuetify(FrTable, {
        slots: { default: markup, actions: () => h('button', 'Add') },
      });

      expect(wrapper.find('.fr-table__title').exists()).toBe(false);
      expect(wrapper.find('.fr-table__actions button').exists()).toBe(true);
    });

    it('shows top alone', () => {
      const wrapper = mountWithVuetify(FrTable, {
        slots: { default: markup, top: () => h('p', { class: 'filter' }, 'Filter') },
      });

      expect(wrapper.find('.fr-table__header .filter').exists()).toBe(true);
      expect(wrapper.find('.fr-table__actions').exists()).toBe(false);
    });
  });

  describe('items', () => {
    it('shows each item through the row slot, given the item and its index', () => {
      const wrapper = mountItems();

      expect(rowTexts(wrapper)).toEqual(['0 Tomato', '1 Basil']);
      expect(wrapper.find('tbody').attributes('id')).toBe('page-rows-tbody');
    });

    it('puts the head slot in the one row of a <thead>, and has no <thead> without it', () => {
      const headed = mountItems({}, { head: () => [h('th', 'Plant'), h('th', 'Kilos')] });
      const bare = mountItems();

      expect(headed.findAll('thead > tr')).toHaveLength(1);
      expect(headed.findAll('thead > tr > th').map((th) => th.text())).toEqual(['Plant', 'Kilos']);
      expect(bare.find('thead').exists()).toBe(false);
    });

    it('keys the rows by a field, or by a function of the item', async () => {
      const byField = mountItems();
      const byFunction = mountItems({ itemValue: (plant: Plant) => plant.name });
      const byDefault = mountWithVuetify(FrTable, {
        props: { items: [{ id: 'a', name: 'Tomato' }] },
        slots: { row: ROW },
      });

      await byField.setProps({ items: [...plants].reverse() });
      await byFunction.setProps({ items: [plants[1]] });

      expect(rowTexts(byField)).toEqual(['0 Basil', '1 Tomato']);
      expect(rowTexts(byFunction)).toEqual(['0 Basil']);
      expect(rowTexts(byDefault)).toEqual(['0 Tomato']);
    });

    it('says there is no data in Vuetify’s words when there are no items', () => {
      const wrapper = mountItems({ items: [] });

      const empty = wrapper.find('tbody#page-rows-tbody > tr.fr-table__empty > td');
      expect(empty.attributes('colspan')).toBe('1000');
      expect(empty.text()).toBe('No data available');
    });

    it('takes its own empty text, or the empty slot', () => {
      const text = mountItems({ items: [], emptyText: 'No plants yet' });
      const slot = mountItems(
        { items: [], emptyText: 'No plants yet' },
        { empty: () => h('em', 'Plant something') },
      );

      expect(text.find('.fr-table__empty').text()).toBe('No plants yet');
      expect(slot.find('.fr-table__empty em').text()).toBe('Plant something');
    });

    it('shows five skeleton rows while loading before any items arrive', () => {
      const wrapper = mountItems({ items: [], loading: true });

      const skeleton = wrapper.find('tbody#skeleton-tbody.fr-table__skeleton');
      expect(skeleton.find('td').attributes('colspan')).toBe('1000');
      const loader = skeleton.findComponent(FrSkeleton);
      expect(loader.props()).toMatchObject({ variant: 'list', rows: 5 });
      expect(wrapper.find('#page-rows-tbody').exists()).toBe(false);
    });

    it('shows the loading slot in place of the skeleton', () => {
      const wrapper = mountItems({ items: [], loading: true }, { loading: () => 'Fetching' });

      expect(wrapper.find('#skeleton-tbody').text()).toBe('Fetching');
      expect(wrapper.findComponent(FrSkeleton).exists()).toBe(false);
    });

    it('keeps showing its rows while loading more', () => {
      const wrapper = mountItems({ loading: true });

      expect(wrapper.find('#skeleton-tbody').exists()).toBe(false);
      expect(rowTexts(wrapper)).toEqual(['0 Tomato', '1 Basil']);
    });

    it('ignores the default slot when given items', () => {
      const wrapper = mountItems({}, { default: () => h('tbody', { class: 'own' }) });

      expect(wrapper.find('.own').exists()).toBe(false);
    });
  });

  describe('height', () => {
    it('grows with its rows unless given a height, and has no fixed header', () => {
      const unset = mountWithVuetify(FrTable, { slots: { default: markup } });
      const auto = mountWithVuetify(FrTable, {
        props: { height: 'auto' },
        slots: { default: markup },
      });

      for (const wrapper of [unset, auto]) {
        const table = wrapper.find('.v-table');
        expect(table.classes()).not.toContain('fr-table--bounded');
        expect(table.classes()).not.toContain('v-table--fixed-header');
        expect(table.attributes('style')).toBeUndefined();
      }
    });

    it('grows up to its height, in pixels or any CSS length, with its header kept in view', () => {
      const pixels = mountWithVuetify(FrTable, {
        props: { height: 320 },
        slots: { default: markup },
      });
      const digits = mountWithVuetify(FrTable, {
        props: { height: '200' },
        slots: { default: markup },
      });
      const viewport = mountWithVuetify(FrTable, {
        props: { height: '50vh' },
        slots: { default: markup },
      });

      const table = pixels.find('.v-table');
      expect(table.classes()).toEqual(
        expect.arrayContaining(['fr-table--bounded', 'v-table--fixed-header']),
      );
      expect(table.classes()).not.toContain('v-table--fixed-height');
      expect(table.attributes('style')).toContain('--fr-table-height: 320px');
      expect(digits.find('.v-table').attributes('style')).toContain('--fr-table-height: 200px');
      expect(viewport.find('.v-table').attributes('style')).toContain('--fr-table-height: 50vh');
      expect(pixels.find('.v-table__wrapper').attributes('style')).toBeUndefined();
    });

    it('fixes the header on its own, or lets it scroll with a height', () => {
      const fixed = mountWithVuetify(FrTable, {
        props: { fixedHeader: true },
        slots: { default: markup },
      });
      const scrolling = mountWithVuetify(FrTable, {
        props: { height: 320, fixedHeader: false },
        slots: { default: markup },
      });

      expect(fixed.find('.v-table').classes()).toContain('v-table--fixed-header');
      expect(scrolling.find('.v-table').classes()).not.toContain('v-table--fixed-header');
    });
  });

  describe('clickable rows', () => {
    it('are not focusable or tinted unless clickable', () => {
      const wrapper = mountItems();

      expect(wrapper.find('tbody > tr').attributes('tabindex')).toBeUndefined();
      expect(wrapper.find('.v-table').classes()).not.toContain('v-table--hover');
    });

    it('puts each row in the tab order, tinted on hover, but not the empty row', () => {
      const wrapper = mountItems({ clickableRows: true });
      const empty = mountItems({ clickableRows: true, items: [] });
      const loading = mountItems({ clickableRows: true, items: [], loading: true });

      expect(wrapper.findAll('tbody > tr').map((row) => row.attributes('tabindex'))).toEqual([
        '0',
        '0',
      ]);
      expect(wrapper.find('.v-table').classes()).toEqual(
        expect.arrayContaining(['v-table--hover', 'fr-table--clickable-rows']),
      );
      expect(empty.find('tr').attributes('tabindex')).toBeUndefined();
      expect(loading.find('tr').attributes('tabindex')).toBeUndefined();
    });

    it('keeps a row’s own tabindex', () => {
      const wrapper = mountWithVuetify(FrTable, {
        props: { clickableRows: true },
        slots: { default: () => h('tbody', [h('tr', { tabindex: '-1' }, [h('td', 'Tomato')])]) },
      });

      expect(wrapper.find('tr').attributes('tabindex')).toBe('-1');
    });

    it('makes rows added later focusable too', async () => {
      const wrapper = mountItems({ clickableRows: true, items: [] });

      await wrapper.setProps({ items: plants });

      expect(wrapper.findAll('tbody > tr').map((row) => row.attributes('tabindex'))).toEqual([
        '0',
        '0',
      ]);
    });

    it('opens a row with Enter or Space, as a click would', async () => {
      const opened: string[] = [];
      const wrapper = mountWithVuetify(FrTable, {
        props: { items: plants, itemValue: 'plantId' as never, clickableRows: true },
        slots: {
          row: ({ item }: { item: unknown }) =>
            h('tr', { onClick: () => opened.push((item as Plant).name) }, [
              h('td', [h('button', { class: 'inner' }, (item as Plant).name)]),
            ]),
        },
      });
      const [tomato, basil] = wrapper.findAll('tbody > tr') as [
        DOMWrapper<Element>,
        DOMWrapper<Element>,
      ];

      await tomato.trigger('keydown', { key: 'Enter' });
      await basil.trigger('keydown', { key: ' ' });
      await basil.trigger('keydown', { key: 'a' });
      await tomato.find('.inner').trigger('keydown', { key: 'Enter' });

      expect(opened).toEqual(['Tomato', 'Basil']);
    });

    it('leaves Enter alone unless the rows are clickable', async () => {
      const opened: string[] = [];
      const wrapper = mountWithVuetify(FrTable, {
        slots: {
          default: () =>
            h('tbody', [h('tr', { onClick: () => opened.push('row') }, [h('td', 'Tomato')])]),
        },
      });

      await wrapper.find('tr').trigger('keydown', { key: 'Enter' });

      expect(opened).toEqual([]);
    });
  });

  describe('pager', () => {
    it('has none unless paged, and no table id', () => {
      const wrapper = mountItems();

      expect(wrapper.find('.fr-table__pager').exists()).toBe(false);
      expect(wrapper.find('.v-table').attributes('id')).toBeUndefined();
    });

    it('shows First, Previous, Next and Last under the table, with the ids drivers page by', () => {
      const wrapper = mountItems({ paged: true });

      expect(wrapper.find('.v-table').attributes('id')).toBe('paginated-table');
      const buttons = wrapper.findAll('.fr-table__pages button');
      expect(buttons.map((button) => button.attributes('id'))).toEqual([
        'btn-first-page',
        'btn-previous-page',
        'btn-next-page',
        'btn-last-page',
      ]);
      expect(buttons.map((button) => button.text())).toEqual(['First', 'Previous', 'Next', 'Last']);
      expect(buttons.every((button) => button.classes().includes('v-btn--variant-tonal'))).toBe(
        true,
      );
      expect(buttons.every((button) => button.classes().includes('v-btn--size-small'))).toBe(true);
    });

    it('enables the buttons that lead somewhere', async () => {
      const wrapper = mountItems({ paged: true });
      const disabled = () =>
        wrapper
          .findAll('.fr-table__pages button')
          .map((b) => b.attributes('disabled') !== undefined);

      expect(disabled()).toEqual([true, true, true, true]);
      await wrapper.setProps({ hasNext: true });
      expect(disabled()).toEqual([true, true, false, false]);
      await wrapper.setProps({ hasPrevious: true, hasNext: false });
      expect(disabled()).toEqual([false, false, true, true]);
    });

    it('emits the page asked for', async () => {
      const wrapper = mountItems({ paged: true, hasNext: true, hasPrevious: true });

      for (const page of ['first', 'previous', 'next', 'last']) {
        await wrapper.find(`#btn-${page}-page`).trigger('click');
      }

      expect(Object.keys(wrapper.emitted())).toEqual(
        expect.arrayContaining(['first', 'previous', 'next', 'last']),
      );
      expect(wrapper.emitted('next')).toEqual([[]]);
    });

    it('takes its own ids and words, English for any left out', () => {
      const wrapper = mountItems({
        paged: true,
        pagerId: 'plants',
        pagerLabels: { previous: 'Anterior', next: 'Siguiente' },
      });

      expect(wrapper.findAll('.fr-table__pages button').map((b) => b.text())).toEqual([
        'First',
        'Anterior',
        'Siguiente',
        'Last',
      ]);
      expect(wrapper.find('#plants-next-page').exists()).toBe(true);
    });

    it('puts the pager-start and pager-end slots at its two ends', () => {
      const wrapper = mountItems(
        { paged: true },
        { 'pager-start': () => 'Page 2', 'pager-end': () => h('button', 'Export') },
      );

      expect(wrapper.find('.fr-table__pager-start').text()).toBe('Page 2');
      expect(wrapper.find('.fr-table__pager-end button').text()).toBe('Export');
    });

    it('has no page size picker without page sizes', () => {
      const wrapper = mountItems({ paged: true });

      expect(wrapper.findComponent(FrSelect).exists()).toBe(false);
      expect(wrapper.find('.fr-table__pager-end label').exists()).toBe(false);
    });

    it('picks a page size from the page sizes, labelled Page size', async () => {
      const wrapper = mountItems({ paged: true, pageSize: 10, pageSizes: [10, 25, 50] });

      const select = wrapper.findComponent(FrSelect);
      expect(select.props()).toMatchObject({
        id: 'btn-page-size',
        modelValue: 10,
        options: [10, 25, 50],
        size: 'small',
      });
      const label = wrapper.find('.fr-table__pager-end label');
      expect(label.text()).toBe('Page size');
      expect(label.attributes()).toMatchObject({ for: 'btn-page-size', id: 'btn-page-size-label' });
      expect(wrapper.find('input#btn-page-size').exists()).toBe(true);

      select.vm.$emit('update:modelValue', 25);
      await nextTick();

      expect(wrapper.emitted('update:pageSize')).toEqual([[25]]);
    });

    describe('focus', () => {
      function mountPaged(props: Record<string, unknown>) {
        return mountWithVuetify(FrTable, {
          props: { items: plants, itemValue: 'plantId' as never, paged: true, ...props },
          slots: { row: ROW },
          attachTo: document.body,
        });
      }

      it('moves to Previous once Next reaches the last page', async () => {
        const wrapper = mountPaged({ hasNext: true, hasPrevious: true });
        const next = wrapper.find<HTMLButtonElement>('#btn-next-page');
        next.element.focus();

        await next.trigger('click');
        await wrapper.setProps({ hasNext: false });
        await nextTick();

        expect(document.activeElement?.id).toBe('btn-previous-page');
        wrapper.unmount();
      });

      it('moves to Next once Previous reaches the first page, even from the page', async () => {
        const wrapper = mountPaged({ hasNext: true, hasPrevious: true });
        await wrapper.find('#btn-previous-page').trigger('click');
        (document.activeElement as HTMLElement | null)?.blur();

        await wrapper.setProps({ hasPrevious: false });
        await nextTick();

        expect(document.activeElement?.id).toBe('btn-next-page');
        wrapper.unmount();
      });

      it('stays where it is when it went elsewhere', async () => {
        const wrapper = mountPaged({ hasNext: true, hasPrevious: true });
        const elsewhere = document.createElement('input');
        document.body.append(elsewhere);
        await wrapper.find('#btn-next-page').trigger('click');
        elsewhere.focus();

        await wrapper.setProps({ hasNext: false });
        await nextTick();

        expect(document.activeElement).toBe(elsewhere);
        wrapper.unmount();
      });

      it('does not move when the pages change without a button pressed', async () => {
        const wrapper = mountPaged({ hasNext: true, hasPrevious: true });

        await wrapper.setProps({ hasNext: false, hasPrevious: false });
        await nextTick();

        expect(document.activeElement).toBe(document.body);
        await wrapper.setProps({ hasNext: true });
        expect(document.activeElement).toBe(document.body);
        wrapper.unmount();
      });
    });
  });
});

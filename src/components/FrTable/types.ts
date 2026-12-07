import type { VNode } from 'vue';

/** What tells one item from another: the key of one of its fields, or a function of the item */
export type FrTableItemValue<Item> = (keyof Item & string) | ((item: Item) => PropertyKey);

/** What the `row` slot is given */
export interface FrTableRowScope<Item> {
  /** The item */
  item: Item;
  /** Its place in `items`, from 0 */
  index: number;
}

/** One of the pager's buttons, and the event it emits */
export type FrTablePage = 'first' | 'previous' | 'next' | 'last';

/** The pager buttons' words, such as a translated `{ previous: 'Anterior' }`; any left out are English */
export type FrTablePagerLabels = Partial<Record<FrTablePage, string>>;

export interface FrTableSlots<Item> {
  /** In the header bar above the table, after the title: a search field, a filter */
  top?: () => VNode[];
  /** Buttons on the right of the header bar above the table */
  actions?: () => VNode[];
  /** With `items`: the heading cells (`<th>`s), inside the one row of the table's `<thead>` */
  head?: () => VNode[];
  /** With `items`: one item's row, the whole `<tr>`. Given the item and its index */
  row?: (scope: FrTableRowScope<Item>) => VNode[];
  /** With `items`: shown while loading before any items arrive, in place of five skeleton rows */
  loading?: () => VNode[];
  /** With `items`: shown when there are none, in place of `empty-text` */
  empty?: () => VNode[];
  /** At the start of the pager, before its buttons */
  'pager-start'?: () => VNode[];
  /** At the end of the pager, after the page size picker */
  'pager-end'?: () => VNode[];
  /** Without `items`: the table's own markup, its `<thead>`, `<tbody>` and `<tfoot>` */
  default?: () => VNode[];
}

import FrDataTableComponent from './FrDataTable.vue';

export type {
  FrDataTableCellScope,
  FrDataTableColumn,
  FrDataTablePageSize,
  FrDataTableSlots,
  FrDataTableSort,
} from './types';

/**
 * A sortable table of `items` in pages, laid out by its `columns`, each
 * `{ key, label, sortable?, width?, align? }`. A column's cells show the item's value at its
 * key, or the `cell.<key>` slot, given the item. `item-value` (`id` by default) tells the rows
 * apart, `sort-by` is the column sorted by first, and `page-size` is 10 rows unless set, or
 * `all`; the pages' footer shows only when the rows don't fit on one. `search` filters the rows,
 * `empty-text` or the `empty` slot shows when there are none, and `label` names the table for
 * assistive tech. A `title`, `top` and `actions` share one header bar above it, padded as a
 * card's title is. Compact, with rows that highlight under the mouse; `size="large"` spaces them
 * out. VDataTable's other props, such as `show-select`, still reach it but are not typed
 */
export const FrDataTable = FrDataTableComponent;

import FrTableComponent from './FrTable.vue';

export type {
  FrTableItemValue,
  FrTablePage,
  FrTablePagerLabels,
  FrTableRowScope,
  FrTableSlots,
} from './types';

/**
 * A plain table styled to the theme, compact unless `size="large"`. Write its `<thead>` and
 * `<tbody>` in the default slot, or give it `items`, each shown by the `row` slot as a whole
 * `<tr>`, under the `head` slot's heading cells; `item-value` (`id` by default) tells them apart.
 * With `items`, `loading` shows skeleton rows until the first arrive, and `empty-text` or the
 * `empty` slot shows when there are none. `label` names the table for assistive tech, `height` is
 * the tallest it grows (its header then stays in view), and `clickable-rows` puts each row in the
 * tab order, opened by Enter or Space. `paged` adds First / Previous / Next / Last buttons below,
 * driven by `has-next` and `has-previous`, and `page-sizes` a picker for `v-model:page-size`. A
 * `title`, `top` and `actions` share one header bar above it, padded as a card's title is.
 * Rows and cells take their look from attributes: `shrink` and `data-align` on cells, `aria-selected`,
 * `aria-disabled`, `data-details`, `data-tone` and `data-depth` on rows. Generic over the items'
 * type, so the row slot's item is typed as given. For a sortable table paged in the browser, use
 * FrDataTable
 */
export const FrTable = FrTableComponent;

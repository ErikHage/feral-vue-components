import FrColComponent from './FrCol.vue';

export type { FrColSpan } from './span';

/**
 * A column of an FrRow, its one slot the content. `cols`, `sm`, `md`, `lg` and `xl` say how many
 * of the row's 12 columns it spans, from that screen size up: 1 to 12, `'auto'` to fit its
 * content, or `true` to share the row equally. Unset, columns share the row equally
 */
export const FrCol = FrColComponent;

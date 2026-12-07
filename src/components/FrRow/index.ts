import FrRowComponent from './FrRow.vue';

export type { FrRowAlign, FrRowJustify, FrRowSpacing } from './spacing';

/**
 * A row of the 12-column grid, its one slot the FrCols, spaced 12px apart (and 12px from the row
 * before it). `spacing="none"` puts them edge to edge; `align` lines them up across the row and
 * `justify` spreads them along it
 */
export const FrRow = FrRowComponent;

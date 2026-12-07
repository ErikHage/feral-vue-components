import type { VNode } from 'vue';

/** One column of an FrDataTable */
export interface FrDataTableColumn {
  /** The item's property shown in the column, and the name of its `cell.<key>` slot */
  key: string;
  /** The column's heading */
  label: string;
  /** Whether a click on its heading sorts by it; true unless false */
  sortable?: boolean;
  /** In pixels, or any CSS length */
  width?: number | string;
  align?: 'start' | 'center' | 'end';
}

/** The column an FrDataTable is sorted by first */
export interface FrDataTableSort {
  key: string;
  order: 'asc' | 'desc';
}

/** How many rows an FrDataTable shows a page, or all of them */
export type FrDataTablePageSize = number | 'all';

/** What a cell slot (`cell.<key>`) gets: the row's own item */
export interface FrDataTableCellScope<Item> {
  item: Item;
}

export type FrDataTableSlots<Item> = {
  /** One cell's content, for the column whose key follows `cell.`: `#cell.actions`, say */
  [key: `cell.${string}`]: ((scope: FrDataTableCellScope<Item>) => VNode[]) | undefined;
} & {
  /** In the header bar above the table, after the title: a search field, a filter */
  top?: () => VNode[];
  /** Buttons on the right of the header bar above the table */
  actions?: () => VNode[];
  /** Shown in place of the rows when there are none, in place of `empty-text` */
  empty?: () => VNode[];
};

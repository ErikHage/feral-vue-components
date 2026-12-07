import FrListComponent from './FrList.vue';

/**
 * A compact column of rows, written in its default slot: FrListItem, with FrListHeader and
 * FrDivider between groups. `padding="none"` runs the rows to its top and bottom edges, and
 * `nav` rounds the rows and insets them, as in a navigation drawer or a menu. VList's other
 * props, such as `lines` and `v-model:selected`, still reach it but are not typed
 */
export const FrList = FrListComponent;

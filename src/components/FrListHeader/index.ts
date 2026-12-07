import FrListHeaderComponent from './FrListHeader.vue';

/**
 * A heading between groups of an FrList's rows. Its text is its default slot or its `title`;
 * the slot wins. `heading-level` (2-6) makes it a real heading, for groups a screen reader user
 * jumps between. VListSubheader's other props, such as `sticky`, still reach it but are not
 * typed
 */
export const FrListHeader = FrListHeaderComponent;

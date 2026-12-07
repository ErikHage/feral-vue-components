import FrListItemComponent from './FrListItem.vue';

export type { FrListItemPadding, FrListItemScope } from './types';

/**
 * One row of an FrList, compact: `title` and `subtitle` (or their slots), an `icon` at the start
 * (or the `prepend` slot), `detail` text at the end (or the `append` slot), and the default slot
 * under them. `active` marks the current row, `href` and `to` make it a link, and `@click` makes
 * it clickable. `highlighted` tints it with a primary edge, `dimmed` makes it recede, and
 * `padding` sets the space round its content. VListItem's other props, such as `value` and
 * `rounded`, still reach it but are not typed
 */
export const FrListItem = FrListItemComponent;

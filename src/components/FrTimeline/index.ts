import FrTimelineComponent from './FrTimeline.vue';

export type { FrTimelineItemScope, FrTimelineReader } from './types';

/**
 * Events in order down a line, each marked by a dot, with its content from the `item` slot
 * (given the `item` and its `index`). `color` gives each dot's colour, a tone or a hue, and
 * `status-label` what that colour means, read out before the content: each the key of a field of
 * the item, or a function of it. A dot with no colour is a soft grey. `size="small"` makes it
 * compact. Generic over the items' type, so the slot's item is typed as given
 */
export const FrTimeline = FrTimelineComponent;

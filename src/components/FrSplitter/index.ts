import FrSplitterComponent from './FrSplitter.vue';

export type { FrSplitterDirection } from './types';

/**
 * Two panes (the `first` and `second` slots) side by side, or one above the other with
 * `direction="column"`, with a handle between them the viewer drags, or moves with the arrow keys
 * (Home and End for the limits), to share out the space. `v-model` is the first pane's share, in
 * percent (50 unset), kept between `min` and `max` (10 and 90), so the app can remember it.
 * `label` names what the handle resizes, such as Instruments; `height` is in pixels or any CSS
 * length, and unset it fills what holds it
 */
export const FrSplitter = FrSplitterComponent;

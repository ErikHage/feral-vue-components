import FrProgressBarComponent from './FrProgressBar.vue';

export type { FrProgressBarColor, FrProgressBarPinned, FrProgressBarSegment } from './types';

/**
 * How far along something is: a bar filled to `value` (0 to 100), or moving with
 * `indeterminate`. `segments` shows parts of one whole side by side instead, such as the phases
 * of a run, each as wide as its share and named by its `label`. `color` is primary unset, a tone
 * or hue, or `contrast` on a coloured surface; `height` in pixels (4 unset); `pinned` lays it
 * along the `top` or `bottom` edge of its container. `label` names it for assistive technology,
 * and the default slot shows text over the bar on a pill
 */
export const FrProgressBar = FrProgressBarComponent;

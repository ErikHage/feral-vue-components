import FrSliderComponent from './FrSlider.vue';

export type { FrSliderColor, FrSliderTicks } from './types';

/**
 * Picks a number between `min` and `max` (0 and 100 unset) in `step`s by dragging or with the
 * arrow keys, with its label above it as every feral field's (`label`, `description`,
 * `label-icon`, `width`). It reports the value through `v-model` as it moves, and with `end` once
 * let go. `ticks` marks values along the track; given as an object of value to label, the labels
 * show under the track and are read out for the value. `color` is primary unset
 */
export const FrSlider = FrSliderComponent;

import FrSpinnerComponent from './FrSpinner.vue';

export type { FrSpinnerColor, FrSpinnerSize } from './types';

/**
 * Shows that something is loading: a spinning ring, primary unless `color` says otherwise (a
 * tone, a hue, or `contrast` on a coloured surface). `size` is in pixels, or `small`, `large` or
 * `x-large`; `thin` gives it a 2px ring for inside a field or a button. `label` (Loading, unset)
 * names it for assistive technology
 */
export const FrSpinner = FrSpinnerComponent;

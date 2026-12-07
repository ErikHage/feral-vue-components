import FrDisplayScaleComponent from './FrDisplayScale.vue';

export type { FrDisplayScaleSize } from './types';

/**
 * Shows everything in its default slot larger, for a screen read from across a room such as a
 * wallboard: the text, from FrText's variants to Vuetify's type classes, icons and progress bars
 * grow with the window's width. `size` is `large`, the default and so far the only size
 */
export const FrDisplayScale = FrDisplayScaleComponent;

import FrStackComponent from './FrStack.vue';

export type { FrStackAlign, FrStackGap } from './types';

/**
 * Lays its children out one under the other, 12px apart (`gap="small"` for 4px), each stretched
 * to the stack's width unless `align` says otherwise. `grow-last` gives the last child the spare
 * height; `fill` makes the stack as tall as its parent and no taller, the last child taking what
 * the others leave (`grow-last`) or keeping to its own height until there is no room
 * (`shrink-last`), scrolling within it. `max-width` and `min-height` take pixels or any CSS length
 */
export const FrStack = FrStackComponent;

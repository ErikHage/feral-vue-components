import FrStackComponent from './FrStack.vue';

export type { FrStackAlign, FrStackGap } from './types';

/**
 * Lays its children out one under the other, 12px apart (`gap="small"` for 4px), each stretched
 * to the stack's width unless `align` says otherwise. `grow-last` gives the last child the spare
 * height; `fill` makes the stack fill its parent's height (with `grow-last`, the last child shrinks
 * to fit, so it can scroll); `max-width` caps its width, in px or any CSS width
 */
export const FrStack = FrStackComponent;

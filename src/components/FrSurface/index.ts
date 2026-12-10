import FrSurfaceComponent from './FrSurface.vue';

export type { FrSurfacePadding, FrSurfacePinned, FrSurfaceSticky } from './types';

/**
 * A plain background for a region of the page, rounded, its content inset by `padding` (24px by
 * default). Surfaces stacked one after another space themselves apart. `color`, `transparent`,
 * `bordered`, `raised`, `floating` and `accent` change its look; `pinned="bottom"` keeps it at
 * the bottom of the window, such as a save bar; `label` makes it a named landmark
 */
export const FrSurface = FrSurfaceComponent;

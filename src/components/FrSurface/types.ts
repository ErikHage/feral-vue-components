/**
 * The space between the surface's edge and its content, on the shared scale: none, x-small 12px,
 * small 16px, medium 24px (the default) or large 32px
 */
export type FrSurfacePadding = 'none' | 'x-small' | 'small' | 'medium' | 'large';

/** Where a sticky surface stays: at the bottom of the window, such as a save bar */
export type FrSurfaceSticky = 'bottom';

/** Deprecated, kept until 2.0: use FrSurfaceSticky */
export type FrSurfacePinned = FrSurfaceSticky;

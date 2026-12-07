/** Which side of the main content an FrSidebar's aside sits on */
export type FrSidebarSide = 'start' | 'end';

/**
 * How an FrSidebar's two parts share their height: `both` grow to the taller of the two, `main`
 * grows to at least the aside's height, and `aside` is as tall as the main content and no taller,
 * scrolling within it
 */
export type FrSidebarFill = 'both' | 'main' | 'aside';

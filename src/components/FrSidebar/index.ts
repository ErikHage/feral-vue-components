import FrSidebarComponent from './FrSidebar.vue';

export type { FrSidebarFill, FrSidebarSide } from './types';

/**
 * A narrow aside (the `aside` slot), such as a menu or filters, beside main content (the default
 * slot) that takes the rest of the row, 12px apart. Once the main content would be narrower than
 * half the row, the aside moves above it (below it, with `side="end"`). `aside-width` is its
 * width (240 unset, in pixels or any CSS length), and `aside-label` makes it a landmark of that
 * name. `sticky` keeps it in view as the page scrolls (a number keeps it that many pixels below
 * the top), while it sits beside the main content. `fill` shares the height: `both` grow to the
 * taller, `main` grows to at least the aside's height, `aside` is as tall as the main content and
 * scrolls within it
 */
export const FrSidebar = FrSidebarComponent;

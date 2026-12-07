import FrOverlayComponent from './FrOverlay.vue';

export type { FrOverlayLocation } from './types';

/**
 * Holds its default slot over the whole window, such as a stamp or a mascot in a corner of a
 * wallboard, while clicks pass through it to the page beneath. `location` centres it (the
 * default) or puts it in a corner (`top-start`, `top-end`, `bottom-start`, `bottom-end`);
 * `dimmed` shades the page a little; `clear-of-shell` keeps it to the page, clear of the app
 * shell's bar, drawer and pinned footer; `fade-on-hover` fades it out while the pointer is over
 * its content
 */
export const FrOverlay = FrOverlayComponent;

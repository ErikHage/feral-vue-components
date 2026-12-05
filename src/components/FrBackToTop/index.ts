import FrBackToTopComponent from './FrBackToTop.vue';

/**
 * A floating button that scrolls a long page back to its top, shown once the page has scrolled
 * past `threshold` pixels (400 by default). It scrolls smoothly unless the viewer prefers reduced
 * motion, then moves focus to the page's `<main>`. `label` names it ("Back to top"); other
 * attributes, such as `location` or `id`, reach its FrFab
 */
export const FrBackToTop = FrBackToTopComponent;

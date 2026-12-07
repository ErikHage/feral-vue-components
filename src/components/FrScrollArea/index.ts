import FrScrollAreaComponent from './FrScrollArea.vue';

/**
 * Scrolls its content within it: across when it is wider, such as a chart drawn at a fixed
 * width, and down past `max-height`, or past `height` when it should be that tall whatever it
 * holds. Both take pixels or any CSS length, such as 70vh. `label` names it as a region and puts
 * it in the tab order, so it can be scrolled by keyboard
 */
export const FrScrollArea = FrScrollAreaComponent;

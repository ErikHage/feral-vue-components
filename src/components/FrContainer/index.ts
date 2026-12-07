import FrContainerComponent from './FrContainer.vue';

/**
 * Holds a page's content, its one slot. It spans the full width unless `:fluid="false"`, which
 * stops at Vuetify's width for the screen; `max-width` centres it at no wider than that, such as
 * a sign-in form; `fill-height` makes it at least as tall as the window below the app bar, its
 * content centred down it
 */
export const FrContainer = FrContainerComponent;

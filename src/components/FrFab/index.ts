import FrFabComponent from './FrFab.vue';

export type { FrFabColor, FrFabLocation } from './types';

/**
 * A floating action button, fixed in a corner of the window above the page (`location`, bottom-end
 * by default), clear of the app bar and the navigation drawer. `icon` and `label` are required:
 * the label names the button, and `extended` shows it beside the icon. v-model shows and hides it,
 * with Vuetify's FAB transition. Attributes (id, @click...) land on the button
 */
export const FrFab = FrFabComponent;

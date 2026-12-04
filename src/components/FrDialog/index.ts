import FrDialogComponent from './FrDialog.vue';

export { frDialogWidths, type FrDialogSize } from './size';

/**
 * A Vuetify VDialog laid out as a card: a header from `title` and `subtitle` (or the `title`
 * slot) and, when `closable`, a close button; a fixed `header` slot under it; the default slot
 * as the body; and along the bottom, `actions-start` on the left, then the `actions` slot and the
 * Cancel and confirm buttons `confirm-text` builds on the right. Opens through its `activator`
 * slot or `v-model`, emits `close` however it closes, and hands focus back to whatever opened it
 */
export const FrDialog = FrDialogComponent;

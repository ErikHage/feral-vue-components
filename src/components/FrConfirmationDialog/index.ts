import FrConfirmationDialogComponent from './FrConfirmationDialog.vue';

/**
 * An FrDialog that asks one question: a required `title`, a `message` (or the default slot) that
 * screen readers read as its description, and Cancel and confirm buttons. `confirm` fires when
 * confirmed, closing it unless `auto-close` is off; `cancel` fires once whenever the user closes it
 * otherwise. Opens through its `activator` slot or `v-model`
 */
export const FrConfirmationDialog = FrConfirmationDialogComponent;

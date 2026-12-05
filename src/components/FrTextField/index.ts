import FrTextFieldComponent from './FrTextField.vue';

export type { FrTextFieldType } from './types';

/**
 * A one-line field in the feral look (solo, rounded, compact; `size="large"` for comfortable),
 * with its `label`, `description` and `required` mark above it. `rules` and `required` validate
 * it; `error` and `invalid` mark it; `hint`, `prefix`, `suffix`, `icon` and `end-icon` (which
 * emits `end-icon-click`) sit around the value. The `action` slot goes beside the input. Other
 * attributes go on to the input, and class and style on the labelled group
 */
export const FrTextField = FrTextFieldComponent;

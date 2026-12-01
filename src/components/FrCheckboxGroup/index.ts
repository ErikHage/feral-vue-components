import FrCheckboxGroupComponent from './FrCheckboxGroup.vue';

export type { FrCheckboxGroupOption } from './types';

/**
 * A labelled row of checkboxes, one per option, wrapping when they don't fit. Its v-model is the
 * ticked options' values. Options are plain values, or objects whose label and value are read
 * from `option-label` (`label`) and `option-value` (`value`). `label`, `description`, `required`,
 * `label-icon` and `label-icon-color` go to its FrFieldGroup, and the label and description name
 * and describe the group for assistive technology. `empty-text` shows when there are no options;
 * `id-prefix` gives each checkbox an id; the append slot follows the checkboxes
 */
export const FrCheckboxGroup = FrCheckboxGroupComponent;

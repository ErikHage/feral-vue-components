import FrChipGroupComponent from './FrChipGroup.vue';
import type { FrChipGroupProps, FrChipGroupSlots } from './types';

export type { FrChipGroupProps, FrChipGroupSize, FrChipGroupSlots } from './types';

/**
 * A row of small filter chips, one per option, to pick one (`v-model`) or several (`multiple`).
 * Options are plain values, or objects read through `option-label`, `option-value`,
 * `option-color` and `option-icon`, each a key or a function. One is always picked unless
 * `clearable`; `wrap` wraps the row, `emphasize-selected` fills the picked chips, and `id-prefix`
 * gives each chip an id. The `option` slot gets the caller's own option
 */
export const FrChipGroup = FrChipGroupComponent as unknown as new <Option = unknown>(
  props: FrChipGroupProps<Option>,
) => {
  $props: FrChipGroupProps<Option>;
  $slots: FrChipGroupSlots<Option>;
};

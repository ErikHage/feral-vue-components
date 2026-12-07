import FrSegmentedControlComponent from './FrSegmentedControl.vue';
import type { FrSegmentedControlProps, FrSegmentedControlSlots } from './types';

export type {
  FrSegmentedControlProps,
  FrSegmentedControlSize,
  FrSegmentedControlSlots,
} from './types';

/**
 * A few options side by side in one bordered bar, the picked one filled primary, such as a
 * chart's Day, Week and Month, with its label above it as every feral field's. One is always
 * picked unless `clearable`; `multiple` picks several. Options are plain values, or objects read
 * through `option-label`, `option-value` and `option-disabled`, each a key or a function;
 * `id-prefix` gives each button an id. As tall as an FrBtn (36px), or `small` (28px) or `large`
 * (44px); `field-height` makes it as tall as the fields beside it. The `option` slot gets the
 * caller's own option
 */
export const FrSegmentedControl = FrSegmentedControlComponent as unknown as new <Option = unknown>(
  props: FrSegmentedControlProps<Option>,
) => {
  $props: FrSegmentedControlProps<Option>;
  $slots: FrSegmentedControlSlots<Option>;
};

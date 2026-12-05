import type { VNode } from 'vue';
import FrSelectComponent from './FrSelect.vue';
import type { FrOptionFieldProps, FrOptionSlotScope } from '../../utils/field-options';

export type { FrOptionReader, FrOptionSlotScope } from '../../utils/field-options';

export interface FrSelectSlots<Option> {
  /** How a chosen option shows in the field, in place of its label */
  selection?: (scope: FrOptionSlotScope<Option>) => VNode[];
  /** An option's row in the menu: the content goes where its label would */
  option?: (scope: FrOptionSlotScope<Option>) => VNode[];
}

/** FrSelect's props, with the option readers typed by the options given */
export type FrSelectProps<Option> = FrOptionFieldProps<Option>;

/**
 * A field that picks from a menu of `options`, in the feral look, with its `label`,
 * `description` and `required` mark above it. Options are plain values, or objects read through
 * `option-label` and `option-value`; `option-description` adds a line under each label and
 * `option-disabled` stops one being chosen. `multiple`, `chips` and `removable-chips` pick
 * several. The `option` and `selection` slots get the caller's own option. Other attributes go
 * on to the input, and class and style on the labelled group; the menu is `<id>-menu`
 */
export const FrSelect = FrSelectComponent as unknown as new <Option = unknown>(
  props: FrSelectProps<Option>,
) => {
  $props: FrSelectProps<Option>;
  $slots: FrSelectSlots<Option>;
  /** Moves focus into the field */
  focus: () => void;
};

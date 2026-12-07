import type { VNode } from 'vue';
import type { FrOptionReader, FrOptionSlotScope } from '../../utils/field-options';
import type { FrFieldGroupIconColor } from '../FrFieldGroup/types';

/** How tall an FrSegmentedControl is: unset, as tall as a standard FrBtn (36px) */
export type FrSegmentedControlSize = 'small' | 'large';

/** FrSegmentedControl's props, with the option readers typed by the options given */
export interface FrSegmentedControlProps<Option> {
  modelValue?: unknown;
  'onUpdate:modelValue'?: (value: unknown) => void;
  options: readonly Option[];
  optionLabel?: FrOptionReader<Option, string | number>;
  optionValue?: FrOptionReader<Option, unknown>;
  optionDisabled?: FrOptionReader<Option, boolean | undefined>;
  idPrefix?: string;
  clearable?: boolean;
  multiple?: boolean;
  disabled?: boolean;
  fieldHeight?: boolean;
  size?: FrSegmentedControlSize;
  label?: string;
  description?: string;
  labelIcon?: string;
  labelIconColor?: FrFieldGroupIconColor;
  labelSize?: 'small';
  width?: number | string;
}

export interface FrSegmentedControlSlots<Option> {
  /** An option's content, in place of its label, which still names it */
  option?: (scope: FrOptionSlotScope<Option>) => VNode[];
}

import type { VNode } from 'vue';
import type { FrOptionReader, FrOptionSlotScope } from '../../utils/field-options';

/** The size of an FrChipGroup's chips: small unless set */
export type FrChipGroupSize = 'x-small' | 'small' | 'large';

/** FrChipGroup's props, with the option readers typed by the options given */
export interface FrChipGroupProps<Option> {
  modelValue?: unknown;
  'onUpdate:modelValue'?: (value: unknown) => void;
  options: readonly Option[];
  optionLabel?: FrOptionReader<Option, string | number>;
  optionValue?: FrOptionReader<Option, unknown>;
  optionColor?: FrOptionReader<Option, string | undefined>;
  optionIcon?: FrOptionReader<Option, string | undefined>;
  idPrefix?: string;
  clearable?: boolean;
  multiple?: boolean;
  wrap?: boolean;
  emphasizeSelected?: boolean;
  size?: FrChipGroupSize;
}

export interface FrChipGroupSlots<Option> {
  /** A chip's content, in place of its option's label */
  option?: (scope: FrOptionSlotScope<Option>) => VNode[];
}

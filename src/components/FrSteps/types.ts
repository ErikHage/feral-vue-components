import type { FrOptionReader } from '../../utils/field-options';

/** How FrSteps lays its steps out: in a row (the default), or in a column, such as a side rail */
export type FrStepsOrientation = 'horizontal' | 'vertical';

/** FrSteps' props, with the step readers typed by the steps given */
export interface FrStepsProps<Step> {
  modelValue?: unknown;
  'onUpdate:modelValue'?: (value: unknown) => void;
  steps: readonly Step[];
  optionLabel?: FrOptionReader<Step, string | number>;
  optionValue?: FrOptionReader<Step, unknown>;
  optionDescription?: FrOptionReader<Step, string | undefined>;
  optionDisabled?: FrOptionReader<Step, boolean | undefined>;
  orientation?: FrStepsOrientation;
  readonly?: boolean;
  idPrefix?: string;
}

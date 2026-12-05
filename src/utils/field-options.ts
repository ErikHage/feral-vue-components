import type { PropType } from 'vue';
import type { FrFieldGroupIconColor } from '../components/FrFieldGroup/types';
import type { FrFieldRule, FrFieldSize } from './field-labelling';

/** How a field reads something from an option: a key of it, or a function of it */
export type FrOptionReader<Option = unknown, Result = unknown> =
  string | ((option: Option) => Result);

/** Reads something from an option through a key or a function; undefined without a reader */
export function readOption(option: unknown, reader: FrOptionReader | undefined): unknown {
  if (reader === undefined) {
    return undefined;
  }
  if (typeof reader === 'function') {
    return reader(option);
  }
  return option !== null && typeof option === 'object'
    ? (option as Record<string, unknown>)[reader]
    : undefined;
}

/** The props optionItemProps reads */
interface OptionReaders {
  readonly optionDisabled?: FrOptionReader<unknown>;
  readonly optionDescription?: FrOptionReader<unknown>;
}

/**
 * Vuetify's item-props for the option readers given: each option's disabled state and the
 * description under its label. Undefined when neither is given, so Vuetify reads nothing more
 */
export function optionItemProps(props: OptionReaders) {
  if (props.optionDisabled === undefined && props.optionDescription === undefined) {
    return undefined;
  }
  return (option: unknown) => ({
    disabled: Boolean(readOption(option, props.optionDisabled as FrOptionReader)),
    subtitle: readOption(option, props.optionDescription as FrOptionReader),
  });
}

/** Props FrSelect and FrAutocomplete share, for the options they list */
export const OPTION_PROPS = {
  /** Plain values, or objects read through optionLabel and optionValue */
  options: { type: Array as PropType<readonly unknown[]>, default: () => [] },
  /** The key of each option's label, or a function giving it */
  optionLabel: {
    type: [String, Function] as PropType<FrOptionReader<unknown, string>>,
    default: 'label',
  },
  /** The key of each option's value */
  optionValue: { type: String, default: 'value' },
  /** The key of a line shown under each option's label in the menu, or a function giving it */
  optionDescription: {
    type: [String, Function] as PropType<FrOptionReader<unknown, string | undefined>>,
    default: undefined,
  },
  /** The key of whether each option can't be chosen, or a function giving it */
  optionDisabled: {
    type: [String, Function] as PropType<FrOptionReader<unknown, boolean | undefined>>,
    default: undefined,
  },
  /** Model the whole option rather than its value */
  returnObject: { type: Boolean, default: false },
  /** Model an array of the chosen options */
  multiple: { type: Boolean, default: false },
  /** With multiple, show each chosen option as a chip rather than in a comma-separated list */
  chips: { type: Boolean, default: false },
  /** Chips with a button that removes their option */
  removableChips: { type: Boolean, default: false },
  /** What the menu says when there is no option to show; unset, Vuetify's own message */
  emptyText: { type: String, default: undefined },
};

/** What an option slot gets: the caller's own option and its position */
export interface FrOptionSlotScope<Option> {
  option: Option;
  index: number;
}

/** The props FrSelect and FrAutocomplete share, with the option readers typed by the options */
export interface FrOptionFieldProps<Option> {
  label?: string;
  description?: string;
  labelIcon?: string;
  labelIconColor?: FrFieldGroupIconColor;
  labelSize?: 'small';
  width?: number | string;
  modelValue?: unknown;
  'onUpdate:modelValue'?: (value: unknown) => void;
  options?: readonly Option[];
  optionLabel?: FrOptionReader<Option, string>;
  optionValue?: string;
  optionDisabled?: FrOptionReader<Option, boolean | undefined>;
  optionDescription?: FrOptionReader<Option, string | undefined>;
  returnObject?: boolean;
  multiple?: boolean;
  chips?: boolean;
  removableChips?: boolean;
  emptyText?: string;
  placeholder?: string;
  hint?: string;
  persistentHint?: boolean;
  icon?: string;
  clearable?: boolean;
  loading?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  error?: string;
  invalid?: boolean;
  required?: boolean;
  rules?: readonly FrFieldRule[];
  id?: string;
  size?: FrFieldSize;
}

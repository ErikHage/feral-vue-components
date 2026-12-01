/**
 * One of an FrCheckboxGroup's options: a plain value, which is its own label, or an object whose
 * label and value are read from the keys option-label and option-value name
 */
export type FrCheckboxGroupOption = string | number | boolean | null | Record<string, unknown>;

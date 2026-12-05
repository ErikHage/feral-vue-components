/** What a required field says under itself while it is empty */
export const REQUIRED_MESSAGE = 'This field is required';

/** A Vuetify rule: true when the value passes, or the message to show under the field */
type Rule = (value: unknown) => true | string;

/**
 * A Vuetify rule, so the message shows once the field is left empty and an enclosing form counts
 * it as invalid. An empty array when the field is not required
 */
export function requiredRules(required: boolean): Rule[] {
  return required ? [(value) => hasValue(value) || REQUIRED_MESSAGE] : [];
}

function hasValue(value: unknown): boolean {
  if (Array.isArray(value)) {
    return value.length > 0;
  }
  return value !== null && value !== undefined && value !== '';
}

/** For a checkbox or switch that must be on, such as agreeing to terms */
export function requiredTickRules(required: boolean): Rule[] {
  return required
    ? [(value) => (Array.isArray(value) ? value.length > 0 : value === true) || REQUIRED_MESSAGE]
    : [];
}

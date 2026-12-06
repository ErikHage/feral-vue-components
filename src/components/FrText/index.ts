import FrTextComponent from './FrText.vue';

export type { FrTextAlign, FrTextColor, FrTextVariant, FrTextWeight } from './types';

/**
 * Text in a step of the type scale (`variant`, `body1` by default), rendered as that step's
 * element unless `as` names another. Props style it with Vuetify's classes: `weight`, `muted`,
 * `color`, `align`, `uppercase`, `strike`, `italic`, `break-words` and `keep-lines`; `truncate`
 * (`'start'` for the ellipsis at the start), `lines` and `max-width` limit it; `monospace` and
 * `tabular` change its figures; `link` makes it clickable, and a button unless it is an `a`; `to`
 * makes it the app's RouterLink. An `a` is in the primary colour and underlined
 */
export const FrText = FrTextComponent;

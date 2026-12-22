import FrTimeFieldComponent from './FrTimeField.vue';

export type { FrTimeFormat } from './types';

/**
 * A field holding a time of day, typed (930, 9:30, 9.30pm) or picked from a clock that opens from
 * the clock button at its start, or ArrowDown. v-model is a local HH:mm on a 24-hour clock, or
 * null while empty or while the typed text is no time; `format` shows it as 14:30 ('24hr') or
 * 2:30 PM ('ampm'). `min` and `max` bound it, and `step` sets the minutes the clock offers. It
 * takes FrTextField's label props, `hint`, `required`, `clearable`, `error`, `invalid`, `size`
 * and `icon`. Given an `id`, the clock button is `<id>-open` and the clock `<id>-menu`
 */
export const FrTimeField = FrTimeFieldComponent;

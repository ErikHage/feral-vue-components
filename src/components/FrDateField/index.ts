import FrDateFieldComponent from './FrDateField.vue';

/**
 * A field showing one day in the app's locale, picked from a calendar that opens under it. A
 * click on a day picks it and closes the calendar. v-model is a YYYY-MM-DD day, or null for none;
 * `min` and `max` bound the calendar. It takes FrTextField's label props, `hint`, `required`,
 * `clearable`, `error`, `invalid`, `size` and `icon` (a calendar by default). Given an `id`, the
 * calendar is `<id>-menu` and its days `<id>-day-<YYYY-MM-DD>`
 */
export const FrDateField = FrDateFieldComponent;

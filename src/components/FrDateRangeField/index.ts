import FrDateRangeFieldComponent from './FrDateRangeField.vue';

export type { FrDateRange, FrDateRangePreset } from './types';

/**
 * A field showing a range of days in the app's locale, picked from a calendar that opens under
 * it: the first click starts the range and the second ends it. The range is written short (Dec 1 –
 * 5, 2026), and one still too long for the field ends in an ellipsis, with the whole in a tooltip
 * and, as `<id>-range`, above the open calendar. v-model is [start, end] as
 * YYYY-MM-DD days, or [] for none. `presets` sit beside the calendar (above it on narrow
 * screens); `min` and `max` bound both. It takes FrTextField's label props, `required`,
 * `clearable`, `error`, `invalid`, `size` and `icon` (a calendar by default). Given an `id`, the
 * calendar is `<id>-menu`, its days `<id>-day-<YYYY-MM-DD>` and the presets `<id>-preset-<n>`
 */
export const FrDateRangeField = FrDateRangeFieldComponent;

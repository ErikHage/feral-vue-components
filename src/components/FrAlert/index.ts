import FrAlertComponent from './FrAlert.vue';

export type { FrAlertSize, FrAlertType } from './types';

/**
 * A message in a tinted, rounded box, coloured by its `type` (success, info, warning or danger).
 * `title` and `text`, or the `title` and default slots, give its content, and the `action` slot
 * sits beside it on the right. `closable` adds a close button that hides it (v-model) and emits
 * `close`; `live` (on by default) has screen readers read it out as it appears; `size="small"`
 * makes it compact
 */
export const FrAlert = FrAlertComponent;

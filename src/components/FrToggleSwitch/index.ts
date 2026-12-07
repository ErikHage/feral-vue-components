import FrToggleSwitchComponent from './FrToggleSwitch.vue';

export type { FrToggleSwitchSize } from './types';

/**
 * A compact, primary, inset on/off switch with its own props, as FrCheckbox has: `v-model` (a
 * boolean), `label` or the `label` slot, `description` under it, `id`, `disabled`, `readonly`,
 * `error`, `invalid`, `required` and `size="small"`. A message under it takes space only while
 * there is one
 */
export const FrToggleSwitch = FrToggleSwitchComponent;

import FrTooltipComponent from './FrTooltip.vue';
import type { FrTooltipProps, FrTooltipSlots } from './types';

export type { FrTooltipProps, FrTooltipSlots } from './types';

/**
 * A hint shown while what it wraps is hovered or holds focus: the `text` prop, or the `content`
 * slot in its place, on the `location` side (top, bottom, left or right; top unset). What it
 * wraps, in the default slot, is described by it. `disabled`, or no text and no content, keeps
 * it shut. Without a default slot it opens only from code, through `model-value` and `target`
 */
export const FrTooltip = FrTooltipComponent as unknown as new () => {
  $props: FrTooltipProps;
  $slots: FrTooltipSlots;
};

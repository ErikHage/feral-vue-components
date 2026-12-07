import type { VNode } from 'vue';
import type { VTooltip } from 'vuetify/components/VTooltip';
import type { FrTooltipLocation } from '../../utils/tooltip-directive';

type VTooltipProps = InstanceType<typeof VTooltip>['$props'];

/**
 * FrTooltip's props: its own, then VTooltip's for opening it from code or timing it, such as
 * `model-value`, `target`, `open-delay` and `open-on-hover`
 */
export interface FrTooltipProps extends Omit<
  VTooltipProps,
  'text' | 'location' | 'disabled' | 'activator' | 'v-slots'
> {
  text?: string;
  location?: FrTooltipLocation;
  disabled?: boolean;
}

export interface FrTooltipSlots {
  /** What the tooltip describes: shown on the page, the tooltip opening over it */
  default?: () => VNode[];
  /** The tooltip's content, in place of the text prop, such as text with a key in it */
  content?: () => VNode[];
}

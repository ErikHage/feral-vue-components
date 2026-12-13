import type { VNode } from 'vue';
import type { FrContainer } from '../FrContainer';
import FrPageComponent from './FrPage.vue';

export interface FrPageSlots {
  /** Replaces the subtitle prop: a line under the title; shown only with a title */
  subtitle?: () => VNode[];
  /** Buttons beside the title, on the right */
  actions?: () => VNode[];
  /** The page's content, across the full width */
  default?: () => VNode[];
}

/**
 * A page: a fluid FrContainer holding an FrPageTitle (given a `title`, with its `subtitle` under it
 * and the `actions` slot beside it) and then the content. It takes FrContainer's props (`fluid`, `max-width`,
 * `fill-height`), which go to the container
 */
export const FrPage = FrPageComponent as unknown as new () => {
  $props: InstanceType<typeof FrContainer>['$props'] & { title?: string; subtitle?: string };
  $slots: FrPageSlots;
};

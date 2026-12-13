import type { VNode } from 'vue';
import FrPageTitleComponent from './FrPageTitle.vue';

export interface FrPageTitleProps {
  /** The page's title */
  title: string;
  /** A line under the title that gives it context, in a quieter style */
  subtitle?: string;
  /** The title's element: `h1` unless the page has one already */
  tag?: string;
}

export interface FrPageTitleSlots {
  /** Replaces the subtitle prop: a line under the title */
  subtitle?: () => VNode[];
  /** Buttons beside the title, on the right; they wrap below it when there isn't room */
  actions?: () => VNode[];
}

/**
 * A page's title, bold and scaled with the window, with an `actions` slot on the right that wraps
 * below it on a narrow screen. A `subtitle` (prop or slot) shows as a quieter line under the title
 */
export const FrPageTitle = FrPageTitleComponent as unknown as new () => {
  $props: FrPageTitleProps;
  $slots: FrPageTitleSlots;
};

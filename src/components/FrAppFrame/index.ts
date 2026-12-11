import type { VNode } from 'vue';
import FrAppFrameComponent from './FrAppFrame.vue';

export interface FrAppFrameProps {
  /** The app's name, beside the logo */
  title: string;
  /** A line under the app's name */
  subtitle?: string;
  /**
   * Given, the bar has the theme menu, and the theme the user picks is kept in localStorage as
   * `<storagePrefix>.theme`. Give FrAppShell's `storagePrefix`, so both frames show the same theme
   */
  storagePrefix?: string;
}

export interface FrAppFrameSlots {
  /** The view, such as the app's router-view */
  default?: () => VNode[];
  /** At the bar's end */
  toolbar?: () => VNode[];
}

/**
 * A feral app's frame for the pages shown to someone not logged in, such as the login page or a
 * page not found, rendering its own `v-app`: FrAppShell's bar with the logo, `title` and
 * `subtitle`, the view in the default slot, padded as in FrAppShell, and the app's toasts
 * (FrSnackbarQueue with useToast). With `storagePrefix`, the bar has the theme menu, and the
 * theme is kept under the same key as FrAppShell's
 */
export const FrAppFrame = FrAppFrameComponent as unknown as new () => {
  $props: FrAppFrameProps;
  $slots: FrAppFrameSlots;
};

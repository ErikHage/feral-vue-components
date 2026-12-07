/** Where an FrMenu opens beside its activator */
export type FrMenuLocation =
  'bottom' | 'bottom-start' | 'bottom-end' | 'top' | 'top-start' | 'top-end' | 'left' | 'right';

/** A choice in an FrMenu's list */
export interface FrMenuOption {
  value: string | number;
  label: string;
  /** An mdi icon at the start */
  icon?: string;
  /** Text at the end, such as a count or a shortcut */
  detail?: string | number;
  disabled?: boolean;
}

/** A line between groups of an FrMenu's choices */
export interface FrMenuDivider {
  divider: true;
}

/** One entry of an FrMenu's `items`: a choice, or a line between groups */
export type FrMenuItem = FrMenuOption | FrMenuDivider;

/** A point on the page, in pixels from the window's top left */
export interface FrMenuPosition {
  x: number;
  y: number;
}

/** What the activator slot gets: `props` to bind onto what opens the menu, and whether it is open */
export interface FrMenuActivatorScope {
  props: Record<string, unknown>;
  isActive: boolean;
}

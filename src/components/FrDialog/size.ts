/** How wide an FrDialog may grow: a fixed cap, or `auto` to fit its content. `max-width` overrides it */
export type FrDialogSize = 'sm' | 'md' | 'lg' | 'xl' | 'auto';

/** The max width of each fixed size, in pixels */
export const frDialogWidths = {
  sm: 420,
  md: 560,
  lg: 800,
  xl: 1140,
} as const satisfies Record<Exclude<FrDialogSize, 'auto'>, number>;

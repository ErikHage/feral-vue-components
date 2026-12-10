/**
 * How wide an FrDialog may grow: a fixed cap, or `auto` to fit its content. `max-width` overrides
 * it. `sm`, `md`, `lg` and `xl` are deprecated names for `small`, `medium`, `large` and `x-large`,
 * kept until 2.0
 */
export type FrDialogSize =
  'small' | 'medium' | 'large' | 'x-large' | 'auto' | 'sm' | 'md' | 'lg' | 'xl';

/** The max width of each fixed size, in pixels */
export const frDialogWidths = {
  small: 420,
  medium: 560,
  large: 800,
  'x-large': 1140,
  sm: 420,
  md: 560,
  lg: 800,
  xl: 1140,
} as const satisfies Record<Exclude<FrDialogSize, 'auto'>, number>;

import type { FrHue, FrTone } from '../../utils/colors';

/** An FrProgressBar's colour: a tone, a hue, contrast (the text's colour) or an app's colour */
export type FrProgressBarColor = FrTone | FrHue | 'contrast' | (string & {});

/** One part of a segmented FrProgressBar, as wide as its share of the total */
export interface FrProgressBarSegment {
  /** Its size; a part with none is left out */
  value: number;
  /** A tone, a hue or an app's colour; neutral or unset, the surface's variant */
  color?: FrTone | FrHue | (string & {});
  /** What it is, shown on hovering over it and read out with its share */
  label?: string;
}

/** The edge of the nearest positioned container an FrProgressBar lies along */
export type FrProgressBarPinned = 'top' | 'bottom';

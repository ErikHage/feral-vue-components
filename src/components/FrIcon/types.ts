import type { FrHue, FrTone } from '../../utils/colors';

/** An FrIcon's colour: a tone, a hue, contrast (white, on a coloured surface) or an app's colour */
export type FrIconColor = FrTone | FrHue | 'contrast' | (string & {});

/** An FrIcon's size: a named size, or pixels as a number or a string of digits */
export type FrIconSize = 'x-small' | 'small' | 'large' | 'x-large' | number | `${number}`;

import type { FrHue, FrTone } from '../../utils/colors';

/** An FrSpinner's size: pixels, as a number or a string of digits, or one of Vuetify's names */
export type FrSpinnerSize = number | `${number}` | 'small' | 'large' | 'x-large';

/** An FrSpinner's colour: a tone, a hue, contrast (the text's colour) or an app's colour */
export type FrSpinnerColor = FrTone | FrHue | 'contrast' | (string & {});

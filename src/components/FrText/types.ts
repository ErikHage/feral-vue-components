import type { FrHue, FrTone } from '../../utils/colors';

export type { FrTextVariant } from '../../utils/type-scale';

/** How heavy an FrText's letters are */
export type FrTextWeight = 'light' | 'regular' | 'medium' | 'semibold' | 'bold' | 'black';

/** Where an FrText's lines sit, across its width */
export type FrTextAlign = 'start' | 'center' | 'end';

/**
 * An FrText's colour: a tone, a hue, `contrast` (white, for text on a coloured background), or a
 * colour the app registered with registerColors
 */
export type FrTextColor = FrTone | FrHue | 'contrast' | (string & {});

import type { FrHue, FrTone } from '../../utils/colors';

/** An FrSlider's colour: a tone, a hue or an app's colour */
export type FrSliderColor = FrTone | FrHue | (string & {});

/** Marks along an FrSlider's track: values, or values each with a label shown under it */
export type FrSliderTicks = readonly number[] | Record<number, string>;

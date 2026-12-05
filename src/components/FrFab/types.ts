import type { FrHue, FrTone } from '../../utils/colors';

/** The corner of the window an FrFab floats in */
export type FrFabLocation = 'bottom-end' | 'bottom-start' | 'top-end' | 'top-start';

/** An FrFab's colour: a tone, a hue, or a colour the app registered with registerColors */
export type FrFabColor = FrTone | FrHue | (string & {});

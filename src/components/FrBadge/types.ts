import type { FrHue, FrTone } from '../../utils/colors';

/** An FrBadge's colour: a tone, a hue, or a colour the app registered with registerColors */
export type FrBadgeColor = FrTone | FrHue | (string & {});

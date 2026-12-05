import type { FrHue, FrTone } from '../../utils/colors';

/** An FrAvatar's fill: a tone, a hue, or a colour the app registered with registerColors */
export type FrAvatarColor = FrTone | FrHue | (string & {});

/** An FrAvatar's size: pixels, or one of Vuetify's named sizes */
export type FrAvatarSize = number | `${number}` | 'x-small' | 'small' | 'large' | 'x-large';

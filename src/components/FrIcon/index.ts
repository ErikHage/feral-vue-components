import FrIconComponent from './FrIcon.vue';

export type { FrIconColor, FrIconSize } from './types';

/**
 * An icon, named by `icon` (an mdi name, such as mdi-sprout). `size` is x-small, small, large,
 * x-large or pixels; `color` a tone, a hue or `contrast`; `start` and `end` space it from text
 * beside it. `label` says what it means to assistive tech, where it tells something the text
 * around it does not; without one it is decoration
 */
export const FrIcon = FrIconComponent;

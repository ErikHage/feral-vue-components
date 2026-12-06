import type { FrHue, FrTone } from '../../utils/colors';

/** An FrChip's colour: a tone, a hue, or a colour the app registered with registerColors */
export type FrChipColor = FrTone | FrHue | (string & {});

/** How an FrChip is filled: tinted, solid, or text alone */
export type FrChipVariant = 'tonal' | 'filled' | 'text';

/** An FrChip's size: `tag` is smaller than x-small; unset, the standard size */
export type FrChipSize = 'tag' | 'x-small' | 'small' | 'large';

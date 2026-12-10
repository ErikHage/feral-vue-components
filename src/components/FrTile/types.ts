import type { FrHue, FrTone } from '../../utils/colors';

/** An FrTile's colour: a tone, a hue, or a colour the app registered with registerColors */
export type FrTileColor = FrTone | FrHue | (string & {});

/**
 * The space inside an FrTile: none, xx-small (6px by 8px) or x-small (12px, the default), on the
 * shared scale. small and medium are deprecated names for xx-small and x-small, kept until 2.0
 */
export type FrTilePadding = 'none' | 'xx-small' | 'x-small' | 'small' | 'medium';

/** Filled in the colour (the default), or tonal: a pale tint with its text in the colour */
export type FrTileVariant = 'filled' | 'tonal';

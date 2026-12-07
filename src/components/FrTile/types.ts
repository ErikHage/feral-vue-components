import type { FrHue, FrTone } from '../../utils/colors';

/** An FrTile's colour: a tone, a hue, or a colour the app registered with registerColors */
export type FrTileColor = FrTone | FrHue | (string & {});

/** The space inside an FrTile: none, small (6px by 8px) or medium (12px, the default) */
export type FrTilePadding = 'none' | 'small' | 'medium';

/** Filled in the colour (the default), or tonal: a pale tint with its text in the colour */
export type FrTileVariant = 'filled' | 'tonal';

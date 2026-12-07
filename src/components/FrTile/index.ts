import FrTileComponent from './FrTile.vue';

export type { FrTileColor, FrTilePadding, FrTileVariant } from './types';

/**
 * A small block filled with a colour that says something about it, such as a build's status, with
 * its text in the contrasting colour; `status-label` says what the colour means to screen readers.
 * `variant="tonal"` is a pale tint instead. `dimmed`, `dashed`, `striped` and `taped` mark it out;
 * `wide`, `fill`, `grow` and `share` size it in a row of tiles. With `href`, `to` or `@click` it is
 * a link or a button, and brightens on hover. Its content is the default slot
 */
export const FrTile = FrTileComponent;

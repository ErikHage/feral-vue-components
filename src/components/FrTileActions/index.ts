import FrTileActionsComponent from './FrTileActions.vue';

/**
 * Buttons on an FrTile, shown only while the tile is hovered or holds focus, or always with
 * `shown`. They keep their space while hidden, so the tile does not change shape, and can still be
 * tabbed to. On a screen with no hover they always show. The FrBtns inside are text buttons, in
 * the tile's text colour, unless they say otherwise
 */
export const FrTileActions = FrTileActionsComponent;

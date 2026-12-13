import FrCardComponent from './FrCard.vue';

export type { FrCardPadding, FrCardVariant } from './types';

/**
 * A surface that groups related content, flat and rounded, its content inset by `padding` (24px
 * by default). `title`, `subtitle` and the `title`, `title-end` and `header-end` slots make its
 * header; `actions` and `actions-start` its bottom bar, whose FrBtns are text buttons unless they
 * say otherwise. `raised`, `bordered`, `variant`, `color` and `accent` change its look;
 * `selectable` and `selected` make it a button that can be picked. `wrap-title` lets a long title
 * and subtitle wrap rather than end in an ellipsis
 */
export const FrCard = FrCardComponent;

import FrInlineComponent from './FrInline.vue';

export type { FrInlineAlign, FrInlineGap, FrInlineJustify } from './types';

/**
 * Lays its children out side by side, 12px apart (`gap="small"` for 4px), centred vertically
 * unless `align` says otherwise. `justify` shares out the spare width, `wrap` lets the children
 * wrap onto more rows, and `grow` makes the row fill the spare space of a parent flex layout
 */
export const FrInline = FrInlineComponent;

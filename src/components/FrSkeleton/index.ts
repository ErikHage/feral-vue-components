import FrSkeletonComponent from './FrSkeleton.vue';

export type { FrSkeletonVariant } from './types';

/**
 * Grey shapes standing in for content still loading. `variant` is the shape: `text` (a line, the
 * default), `heading`, `paragraph`, `list` (a row) or `article` (a heading and a paragraph);
 * `rows` stacks that many. `width` is the widest it grows, as FrImage's, and `label` says what is
 * loading to assistive technology ("Loading" unset). Show it in place of the content, with
 * `v-if`, until the content arrives
 */
export const FrSkeleton = FrSkeletonComponent;

import FrTreeComponent from './FrTree.vue';

export type { FrTreeItem, FrTreeSize, FrTreeValue } from './types';

/**
 * Items nested under one another, each opening to show its children. Picking one makes it the
 * current item, held by v-model (null for none); picking it again keeps it. A current item set
 * from outside has its branches opened, so it shows. `item-title`, `item-value` (default `id`)
 * and `item-children` name the keys read from each item; `label` names the tree for assistive
 * tech; `size="small"` gives compact rows
 */
export const FrTree = FrTreeComponent;

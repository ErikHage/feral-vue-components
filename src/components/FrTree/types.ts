/** One item in an FrTree: its title, value and children are read under the keys the tree is given */
export type FrTreeItem = Record<string, unknown>;

/** The value of an FrTree's current item */
export type FrTreeValue = string | number;

/** An FrTree's row height: 'small' for compact rows, or the standard height when unset */
export type FrTreeSize = 'small';

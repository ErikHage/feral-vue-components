/** The space between an FrListItem's edge and its content */
export type FrListItemPadding = 'none' | 'small' | 'medium' | 'large';

/** What an FrListItem's prepend, default and append slots get: the row's state */
export interface FrListItemScope {
  isActive: boolean;
  isSelected: boolean;
  isIndeterminate: boolean;
  select: (value: boolean) => void;
}

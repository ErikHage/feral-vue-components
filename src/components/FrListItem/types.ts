/**
 * The space between an FrListItem's edge and its content: none, or x-small 12px on the shared
 * scale. small (12px), medium (16px) and large (24px) keep their sizes until 2.0, which moves them
 * onto the shared scale (16px, 24px and 32px)
 */
export type FrListItemPadding = 'none' | 'x-small' | 'small' | 'medium' | 'large';

/** What an FrListItem's prepend, default and append slots get: the row's state */
export interface FrListItemScope {
  isActive: boolean;
  isSelected: boolean;
  isIndeterminate: boolean;
  select: (value: boolean) => void;
}

/**
 * An FrBtn's colour: primary unless set. `neutral` takes no colour; `contrast` is for a button on
 * a coloured surface, such as a primary save bar
 */
export type FrBtnColor =
  'primary' | 'neutral' | 'success' | 'info' | 'warning' | 'danger' | 'contrast';

/** How an FrBtn is filled: solid (raised, unless `flat`), tinted, or text alone */
export type FrBtnVariant = 'filled' | 'tonal' | 'text';

/** An FrBtn's size; unset, the standard size */
export type FrBtnSize = 'x-small' | 'small' | 'large';

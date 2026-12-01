/** The space between an FrInline's children: 'small' (4px), or the standard 12px when unset */
export type FrInlineGap = 'small';

/** How an FrInline's children sit in the row, vertically */
export type FrInlineAlign = 'start' | 'center' | 'end' | 'baseline' | 'stretch';

/** How an FrInline shares out the row's spare width */
export type FrInlineJustify =
  'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly';

import type { PropType } from 'vue';

type Columns = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

/**
 * How many of the row's 12 columns an FrCol spans: 1 to 12, `'auto'` to fit its content, or
 * `true` (a bare attribute, such as `sm`) to share the row equally from that screen size up
 */
export type FrColSpan = Columns | `${Columns}` | 'auto' | true;

/** A span prop: unset unless given, so a smaller screen's span carries on up */
export const GRID_SPAN = {
  // Boolean first, so a bare attribute (sm) is true rather than an empty string
  type: [Boolean, Number, String] as PropType<FrColSpan>,
  default: undefined,
  validator: (value: unknown) =>
    value === true || value === 'auto' || (Number(value) >= 1 && Number(value) <= 12),
};

/** An FrDateRangeField's range: [start, end] as YYYY-MM-DD days, or empty for none */
export type FrDateRange = [] | [string, string];

/** A range picked in one click from the list beside the calendar, such as Last month */
export interface FrDateRangePreset {
  /** What the list shows, also set on the item as data-label */
  label: string;
  /** [start, end] as YYYY-MM-DD days */
  range: [string, string];
}

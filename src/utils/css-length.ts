/**
 * A length for a style: a bare number, even written as a string such as "320", is in pixels; any
 * other string, such as 70vh, is passed on as it is
 */
export function cssLength(value: number | string): string {
  return /^\d+(\.\d+)?$/.test(String(value)) ? `${value}px` : String(value);
}

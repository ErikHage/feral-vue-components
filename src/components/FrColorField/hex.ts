/** A colour written as hex: #rgb or #rrggbb, in either case */
export const HEX_COLOR = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** What the field says under itself while its text is not a colour */
export const HEX_COLOR_MESSAGE = 'Enter a color such as #3a7bd5';

/** Passes an empty field, which required checks, and a hex colour */
export const hexColorRules = [
  (value: unknown): true | string =>
    value === null ||
    value === undefined ||
    value === '' ||
    (typeof value === 'string' && HEX_COLOR.test(value)) ||
    HEX_COLOR_MESSAGE,
];

import FrColorFieldComponent from './FrColorField.vue';

/**
 * A field for a colour, typed as hex (#rgb or #rrggbb) or picked from the swatch at its start,
 * which shows the colour and opens a picker (`<id>-swatch`). A picked colour is `#rrggbb` in
 * lower case; text that is not a colour says so under the field. Its label, `required`, `rules`,
 * `error`, `invalid`, `hint`, `clearable`, `size`, `width` and `id` are as FrTextField's
 */
export const FrColorField = FrColorFieldComponent;

import FrBtnComponent from './FrBtn.vue';

export type { FrBtnColor, FrBtnSize, FrBtnVariant } from './types';

/**
 * A button in the feral look: primary, filled and raised, rounded `lg`, unless its `color`
 * (primary, neutral, success, info, warning, danger, contrast), `variant` (filled, tonal, text),
 * `flat` or `size` say otherwise. `label` or the default slot is its text; `icon` sits before it
 * (or after, with `icon-position="end"`), and alone makes an icon button, which needs an
 * `aria-label`. `full-width`, `field-height` (as tall as a labelled field beside it), `align`,
 * `wrap` (long text wraps onto more lines), a `badge` on its corner, `loading`, `disabled`, `href`, `to` and `type` do what they say. In an
 * FrCard's or FrDialog's actions it is a text button unless `variant` is set
 */
export const FrBtn = FrBtnComponent;

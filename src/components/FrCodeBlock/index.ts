import FrCodeBlockComponent from './FrCodeBlock.vue';

/**
 * A `<pre>` whose default slot is the code, shown as written, in a fixed-width font on a tinted,
 * bordered panel. Long lines wrap; past `max-height` it scrolls. `label` names it and puts it in
 * the tab order; `copyable` adds a button in the corner that copies the text
 */
export const FrCodeBlock = FrCodeBlockComponent;

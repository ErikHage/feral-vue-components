import FrProseComponent from './FrProse.vue';

export type { FrProseVariant } from './types';

/**
 * Written instructions in plain markup (`h1` to `h4`, `p`, `ul`, `ol`, `a`, `code`, `kbd`, `pre`,
 * `blockquote`, `strong`, `table`, `img`), spaced and indented like a document, so the page
 * writes the words without classes. `variant` is the body text's size (`body2`, 14px, unset, or
 * `body1`, 16px). `html` shows markup in place of the slot, such as markdown rendered to HTML; it
 * is shown as given, so it must be trusted
 */
export const FrProse = FrProseComponent;

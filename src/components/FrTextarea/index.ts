import FrTextareaComponent from './FrTextarea.vue';

/**
 * A field of several lines, in FrTextField's look and with its label above it in the same way:
 * `label`, `description`, `required`, `rules`, `error`, `invalid`, `hint`, `size`, `width`.
 * `rows` (default 3) sets its starting height, and `auto-grow` lets it grow with the text. Other
 * attributes, such as `counter`, go on to the textarea, and class and style on the labelled group
 */
export const FrTextarea = FrTextareaComponent;

import FrFileFieldComponent from './FrFileField.vue';

/**
 * A field for choosing files from the viewer's machine, in the feral look, with its `label`,
 * `description` and `required` mark above it. `v-model` is the chosen File or null, or an array
 * with `multiple`; `accept` limits the types offered. Until a file is chosen the field says
 * "Choose a file" (`placeholder` changes it), and a chosen name too long for the field ends in an
 * ellipsis. Other attributes go on to the native input, and class and style on the labelled group
 */
export const FrFileField = FrFileFieldComponent;

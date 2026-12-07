import FrFileDropZoneComponent from './FrFileDropZone.vue';

/**
 * A roomy area to drop files on or click to choose them, with its `label` above it as the other
 * fields have. It keeps no files: each pick or drop emits `add` with a `File[]` (the first file
 * alone unless `multiple`), for the host to check, keep and list in the default slot, such as
 * removable chips. `accept` limits the types offered by the picker; dropped files are not
 * filtered. `prompt`, `hint` and `icon` fill the area; `error` marks it invalid. `id` lands on the
 * file input
 */
export const FrFileDropZone = FrFileDropZoneComponent;

import FrImageGalleryComponent from './FrImageGallery.vue';

export type { FrImageGalleryImage } from './types';

/**
 * A grid of photo thumbnails, cropped to `aspect-ratio`, at least `min-thumb-width` wide. Picking
 * one opens it whole in a dialog titled `label`, with its caption and "n of m"; the previous and
 * next buttons, and the Left and Right arrow keys, step through the photos, wrapping at the ends
 */
export const FrImageGallery = FrImageGalleryComponent;

<script setup lang="ts">
import type { FrImageGalleryImage } from '../../src';

/** A placeholder photo, drawn as an SVG: no photos in the repo */
function placeholder(width: number, height: number, hue: number, text: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue} 60% 55%)"/><stop offset="1" stop-color="hsl(${hue + 40} 60% 30%)"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="50%" y="50%" fill="white" font-family="sans-serif" font-size="${Math.round(height / 8)}" text-anchor="middle" dominant-baseline="middle">${text} (${width}×${height})</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const hobbies: FrImageGalleryImage[] = [
  { src: placeholder(1200, 800, 30, 'Flock'), caption: 'The merged flock' },
  { src: placeholder(800, 1200, 90, 'Hens'), caption: 'My original 4 hens' },
  { src: placeholder(1200, 900, 150, 'Chicks'), caption: '2 week old chicks!' },
  { src: placeholder(1600, 700, 210, 'Outside'), caption: 'Chicks first time outside!' },
  { src: placeholder(1000, 1000, 270, 'Coop'), caption: 'The finished coop' },
];

const screenshot: FrImageGalleryImage[] = [
  { src: placeholder(1280, 800, 200, 'Recipes'), caption: 'The recipe list' },
];
</script>

<template>
  <h2 class="text-headline-small mb-4">FrImageGallery</h2>
  <p class="text-medium-emphasis mb-6">
    Custom: a grid of photo thumbnails, cropped to <code>aspect-ratio</code>; picking one opens it
    whole in a dialog titled <code>label</code>, with its caption and "n of m". The buttons and the
    Left and Right arrow keys step through the photos, wrapping at the ends. The photos here are
    generated placeholders.
  </p>

  <h3 class="text-body-large mb-2">Five photos (the defaults: 160px, square)</h3>
  <fr-image-gallery id="gallery-chickens" :images="hobbies" label="Chickens" class="mb-8" />

  <h3 class="text-body-large mb-2">One screenshot, 16:10, at least 240px</h3>
  <fr-image-gallery
    id="gallery-recipes"
    :images="screenshot"
    label="Recipe Viewer UI"
    :aspect-ratio="16 / 10"
    :min-thumb-width="240"
  />
</template>

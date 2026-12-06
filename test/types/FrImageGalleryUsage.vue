<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrImageGallery's
  own props, with `images` and `label` required. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import { FrImageGallery, type FrImageGalleryImage } from '../../src';

const photos: FrImageGalleryImage[] = [{ src: '/flock.jpg', caption: 'The merged flock' }];
</script>

<template>
  <fr-image-gallery
    :images="photos"
    label="Chickens"
    :min-thumb-width="200"
    :aspect-ratio="4 / 3"
  />

  <!-- @vue-expect-error a gallery needs a label, to name it and title its dialog -->
  <fr-image-gallery :images="photos" />
  <!-- @vue-expect-error every gallery photo needs a caption, its alt text -->
  <fr-image-gallery :images="[{ src: '/flock.jpg' }]" label="Chickens" />
  <!-- @vue-expect-error the narrowest thumbnail is a number of pixels -->
  <fr-image-gallery :images="photos" label="Chickens" min-thumb-width="160px" />
</template>

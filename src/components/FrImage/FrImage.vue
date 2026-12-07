<script setup lang="ts">
import { VImg } from 'vuetify/components/VImg';

// The caller's attributes (a class such as mx-auto, an id, @click...) are bound before FrImage's
// own props, so its own win
defineOptions({ name: 'FrImage', inheritAttrs: false });

// A picture, such as a logo or a chart snapshot, shown whole and never wider than what holds it
const props = defineProps({
  src: { type: String, required: true },
  /** Describes the picture for assistive technology */
  alt: { type: String, required: true },
  /**
   * The widest it grows, in pixels or any CSS length; in a narrower space it shrinks to fit.
   * Unset, it fills the width it is given
   */
  width: { type: [Number, String], default: undefined },
});
</script>

<!--
  One VImg, filling its container up to `width`. VImg's width would hold it at that width even
  in a narrower container, so `width` is its max-width
-->
<template>
  <v-img
    v-bind="$attrs"
    class="fr-image"
    :src="props.src"
    :alt="props.alt"
    :max-width="props.width ?? '100%'"
  />
</template>

<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrImage's own
  props on an imported FrImage. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrImage } from '../../src';

function open() {}
</script>

<template>
  <fr-image src="/logo.png" alt="Logo" :width="500" class="mx-auto" @click="open" />
  <fr-image src="/plot.jpg" alt="Bed 3" width="20rem" />

  <!-- @vue-expect-error an image needs a src -->
  <fr-image alt="Logo" />
  <!-- @vue-expect-error an image's width is a number or a CSS length -->
  <fr-image src="/logo.png" alt="Logo" :width="{ max: 500 }" />
</template>

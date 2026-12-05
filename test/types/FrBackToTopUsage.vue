<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrBackToTop's
  own props on an imported FrBackToTop. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrBackToTop } from '../../src';
</script>

<template>
  <fr-back-to-top />
  <fr-back-to-top id="top" :threshold="200" label="Top of the list" location="bottom-start" />

  <!-- @vue-expect-error threshold is a number of pixels -->
  <fr-back-to-top threshold="200" />
  <!-- @vue-expect-error label is a string -->
  <fr-back-to-top :label="true" />
</template>

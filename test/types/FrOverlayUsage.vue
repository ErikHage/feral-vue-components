<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrOverlay's own
  props on an imported FrOverlay. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrOverlay, type FrOverlayLocation } from '../../src';

const corner: FrOverlayLocation = 'bottom-end';
</script>

<template>
  <fr-overlay>Paid</fr-overlay>
  <fr-overlay :location="corner" backdrop clear-of-shell fade-on-hover>Mascot</fr-overlay>

  <!-- @vue-expect-error an overlay sits centred or in a corner, not in the middle -->
  <fr-overlay location="middle" />
</template>

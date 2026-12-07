<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrDisplayScale's
  own props on an imported FrDisplayScale. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import { FrDisplayScale, type FrDisplayScaleSize } from '../../src';

const size: FrDisplayScaleSize = 'large';
</script>

<template>
  <fr-display-scale><p>Beds</p></fr-display-scale>
  <fr-display-scale :size="size" class="pa-4" />

  <!-- @vue-expect-error a display scale is large, so far its only size -->
  <fr-display-scale size="small" />
</template>

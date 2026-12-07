<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrTileActions'
  props on an imported FrTileActions. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrTileActions } from '../../src';
</script>

<template>
  <fr-tile-actions>
    <fr-icon-btn icon="mdi-pin" label="Pin" />
  </fr-tile-actions>
  <fr-tile-actions shown />

  <!-- @vue-expect-error tile actions are shown or not, a boolean -->
  <fr-tile-actions shown="always" />
</template>

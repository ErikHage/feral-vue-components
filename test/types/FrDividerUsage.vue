<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrDivider's own
  props on an imported FrDivider. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrDivider } from '../../src';
</script>

<template>
  <fr-divider class="my-4" />
  <fr-divider vertical />
  <fr-divider>Sowing</fr-divider>

  <!-- @vue-expect-error an upright divider is a boolean, not a direction -->
  <fr-divider vertical="up" />
</template>

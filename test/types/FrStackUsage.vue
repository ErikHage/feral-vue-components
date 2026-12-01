<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrStack's props.
  GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrCard, FrStack } from '../../src';
</script>

<template>
  <fr-stack gap="small" align="center" grow-last fill :max-width="480">
    <fr-card title="North bed" />
    <fr-card title="Greenhouse" />
  </fr-stack>
  <fr-stack max-width="40rem" />

  <!-- @vue-expect-error gap is 'small' or unset -->
  <fr-stack gap="large" />
  <!-- @vue-expect-error not one of the alignments -->
  <fr-stack align="middle" />
  <!-- @vue-expect-error max-width is a number or a string -->
  <fr-stack :max-width="true" />
</template>

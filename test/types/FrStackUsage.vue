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
  <fr-stack max-width="40rem" min-height="50vh" />
  <fr-stack fill shrink-last :min-height="320" />

  <!-- @vue-expect-error gap is 'small' or unset -->
  <fr-stack gap="large" />
  <!-- @vue-expect-error not one of the alignments -->
  <fr-stack align="middle" />
  <!-- @vue-expect-error a stack's children no longer line up on their baseline -->
  <fr-stack align="baseline" />
  <!-- @vue-expect-error a stack's min-height is a number or a string -->
  <fr-stack :min-height="true" />
  <!-- @vue-expect-error max-width is a number or a string -->
  <fr-stack :max-width="true" />
</template>

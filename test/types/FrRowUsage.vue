<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrRow's spacing,
  align and justify on an imported FrRow. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrCol, FrRow } from '../../src';
</script>

<template>
  <fr-row align="center" justify="space-between">
    <fr-col>Content</fr-col>
  </fr-row>
  <fr-row spacing="none"><fr-col>Flush</fr-col></fr-row>

  <!-- @vue-expect-error spacing is only ever none -->
  <fr-row spacing="default" />
  <!-- @vue-expect-error justify is one of the six justifications -->
  <fr-row justify="sideways" />
  <!-- @vue-expect-error align is one of the five alignments -->
  <fr-row align="middle" />
</template>

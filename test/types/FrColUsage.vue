<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrCol's spans on
  an imported FrCol. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrCol, FrRow } from '../../src';
</script>

<template>
  <fr-row>
    <fr-col cols="12" md="6" :lg="4" xl="auto">Content</fr-col>
    <fr-col :sm="true" class="text-center">Shares the row</fr-col>
  </fr-row>

  <!-- @vue-expect-error a span runs from 1 to 12 columns -->
  <fr-col :cols="13" />
  <!-- @vue-expect-error a span is never written as a word other than auto -->
  <fr-col md="half" />
</template>

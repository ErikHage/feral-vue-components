<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrSidebar's props
  and slots on an imported FrSidebar. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrCard, FrSidebar } from '../../src';
</script>

<template>
  <fr-sidebar aside-label="Filters" :aside-width="320" :sticky="64" fill="both">
    <template #aside><fr-card title="Filters" /></template>
    <fr-card title="Plants" />
  </fr-sidebar>
  <fr-sidebar aside-width="20rem" side="end" sticky fill="aside">
    <template #aside>Examples</template>
    Main
  </fr-sidebar>

  <!-- @vue-expect-error a sidebar's side is start or end -->
  <fr-sidebar side="left" />
  <!-- @vue-expect-error a sidebar fills both, main or aside -->
  <fr-sidebar fill="stretch" />
  <!-- @vue-expect-error a sidebar's sticky is a boolean or a number of pixels -->
  <fr-sidebar sticky="64px" />
</template>

<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrPageTitle's
  props, with `title` required, and its subtitle and actions slots. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import { FrPageTitle } from '../../src';
</script>

<template>
  <fr-page-title title="Manage Plants" tag="h2" subtitle="Herbs">
    <template #actions>Add</template>
  </fr-page-title>
  <fr-page-title title="Basil">
    <template #subtitle>Herb / Mint</template>
  </fr-page-title>

  <!-- @vue-expect-error title is required -->
  <fr-page-title />
  <!-- @vue-expect-error subtitle is a string -->
  <fr-page-title title="Plants" :subtitle="3" />
  <fr-page-title title="Plants">
    <!-- @vue-expect-error its only slots are subtitle and actions -->
    <template #caption>Herbs</template>
  </fr-page-title>
</template>

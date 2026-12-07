<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrListHeader's
  own props on an imported FrListHeader. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import { FrListHeader } from '../../src';
</script>

<template>
  <fr-list-header>Herbs</fr-list-header>
  <fr-list-header title="Fruit" :heading-level="3" />

  <!-- @vue-expect-error a list heading cannot be the page's h1 -->
  <fr-list-header title="Herbs" :heading-level="1" />
</template>

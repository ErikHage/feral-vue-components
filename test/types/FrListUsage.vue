<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrList's own
  props on an imported FrList. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrList, FrListItem } from '../../src';
</script>

<template>
  <fr-list nav padding="none" class="mb-4" aria-label="Days">
    <fr-list-item title="Basil" />
  </fr-list>

  <!-- @vue-expect-error a list's padding is none or unset -->
  <fr-list padding="small" />
</template>

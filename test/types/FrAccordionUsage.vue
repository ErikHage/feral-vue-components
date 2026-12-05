<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrAccordion's
  own props on an imported FrAccordion. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrAccordion, FrAccordionPanel, type FrAccordionDensity } from '../../src';

const open = ref<string[]>([]);
const density: FrAccordionDensity = 'compact';
</script>

<template>
  <fr-accordion v-model="open" multiple :density="density">
    <fr-accordion-panel title="Imported" value="a" />
  </fr-accordion>
  <fr-accordion id="plots" class="mb-4" />

  <!-- @vue-expect-error density is 'compact' or unset -->
  <fr-accordion density="comfortable" />
  <!-- @vue-expect-error multiple is a boolean -->
  <fr-accordion multiple="yes" />
</template>

<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrTooltip's own
  props and slots, and the VTooltip props it passes on, on an imported FrTooltip.
  GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrBtn, FrTooltip, type FrTooltipLocation } from '../../src';

const location: FrTooltipLocation = 'bottom';
const open = ref(false);
const anchor = ref<HTMLElement>();
</script>

<template>
  <fr-tooltip text="Copy the link" :location="location" :open-delay="300" disabled>
    <fr-btn icon="mdi-content-copy" label="Copy" />
  </fr-tooltip>
  <fr-tooltip>
    <fr-btn text="Keys" />
    <template #content><strong>ctrl</strong>+c</template>
  </fr-tooltip>
  <fr-tooltip v-model="open" :target="anchor" :open-on-hover="false" :max-width="240">
    <template #content>Bed 3</template>
  </fr-tooltip>

  <!-- @vue-expect-error a tooltip's location is top, bottom, left or right -->
  <fr-tooltip text="Hint" location="end" />
  <fr-tooltip text="Hint">
    <!-- @vue-expect-error a tooltip has no activator slot -->
    <template #activator="{ props }"><fr-btn v-bind="props" /></template>
  </fr-tooltip>
  <!-- @vue-expect-error a tooltip's disabled is a boolean -->
  <fr-tooltip :disabled="'yes'" />
</template>

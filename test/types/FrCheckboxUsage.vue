<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrCheckbox's own
  props, v-model included, and its label slot on an imported FrCheckbox.
  GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrCheckbox } from '../../src';

const climbing = ref(false);
const picked = ref<number[]>([]);
</script>

<template>
  <fr-checkbox
    id="climbing"
    v-model="climbing"
    label="Climbing"
    description="Needs a trellis"
    error="Pick one"
    indeterminate
    invalid
    required
    disabled
    readonly
  />
  <fr-checkbox v-model="picked" :value="3">
    <template #label>Planting <strong>3</strong></template>
  </fr-checkbox>

  <!-- @vue-expect-error a checkbox's v-model is a boolean or an array -->
  <fr-checkbox model-value="ticked" />
  <!-- @vue-expect-error indeterminate is a boolean -->
  <fr-checkbox indeterminate="partly" />
</template>

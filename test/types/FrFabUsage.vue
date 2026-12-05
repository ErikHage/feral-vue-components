<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrFab's own
  props on an imported FrFab. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrFab, type FrFabColor, type FrFabLocation } from '../../src';

const shown = ref(true);
const color: FrFabColor = 'success';
const location: FrFabLocation = 'top-start';
</script>

<template>
  <fr-fab v-model="shown" icon="mdi-plus" label="Add a plot" :color="color" :location="location" />
  <fr-fab id="add" icon="mdi-plus" label="Add a plot" extended @click="shown = false" />

  <!-- @vue-expect-error icon is required -->
  <fr-fab label="Add a plot" />
  <!-- @vue-expect-error not one of the four corners -->
  <fr-fab icon="mdi-plus" label="Add a plot" location="bottom-center" />
  <!-- @vue-expect-error v-model is a boolean -->
  <fr-fab icon="mdi-plus" label="Add a plot" model-value="shown" />
</template>

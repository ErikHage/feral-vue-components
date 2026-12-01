<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get
  FrCheckboxGroup's props and slots. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrCheckboxGroup } from '../../src';

const crops = ref<string[]>([]);
</script>

<template>
  <fr-checkbox-group
    v-model="crops"
    label="Crops"
    description="Pick any"
    required
    label-icon="mdi-sprout"
    label-icon-color="success"
    id-prefix="crop-"
    empty-text="No crops yet"
    disabled
    :options="['Basil', 7, null, { name: 'Leek', id: 2 }]"
    option-label="name"
    option-value="id"
  >
    <template #append><a href="#all">All</a></template>
  </fr-checkbox-group>

  <!-- @vue-expect-error label-icon-color is a tone -->
  <fr-checkbox-group label-icon-color="neutral" />
  <!-- @vue-expect-error options are an array -->
  <fr-checkbox-group options="Basil" />
</template>

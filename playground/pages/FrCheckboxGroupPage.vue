<script setup lang="ts">
import { ref } from 'vue';

const crops = ['Tomatoes', 'Basil', 'Beans', 'Courgettes', 'Leeks', 'Chard', 'Garlic', 'Peas'];
const plots = [
  { name: 'North bed', id: 'north' },
  { name: 'Greenhouse', id: 'glass' },
  { name: 'Herb spiral', id: 'spiral' },
];

const picked = ref<string[]>(['Basil']);
const pickedPlots = ref<string[]>([]);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrCheckboxGroup</h2>
  <p class="text-medium-emphasis mb-6">
    Custom: a labelled row of checkboxes, wrapping when they don't fit, whose v-model is the ticked
    options' values.
  </p>

  <h3 class="text-body-large mb-2">Plain options, label, description, required, label icon</h3>
  <fr-checkbox-group
    id="crops"
    v-model="picked"
    :options="crops"
    label="Crops"
    description="Pick any you will sow this year"
    required
    label-icon="mdi-sprout"
    label-icon-color="success"
    id-prefix="crop-"
    class="mb-2"
    style="max-width: 480px"
  />
  <p class="text-body-medium mb-6">
    v-model: <code id="picked">{{ picked }}</code>
  </p>

  <h3 class="text-body-large mb-2">Object options, option-label, option-value, append slot</h3>
  <fr-checkbox-group
    id="plots"
    v-model="pickedPlots"
    :options="plots"
    option-label="name"
    option-value="id"
    label="Plots"
    class="mb-2"
  >
    <template #append>
      <fr-btn
        label="All"
        variant="text"
        size="small"
        @click="pickedPlots = plots.map((plot) => plot.id)"
      />
    </template>
  </fr-checkbox-group>
  <p class="text-body-medium mb-6">
    v-model: <code id="picked-plots">{{ pickedPlots }}</code>
  </p>

  <h3 class="text-body-large mb-2">disabled</h3>
  <fr-checkbox-group
    id="disabled"
    :model-value="['Leeks']"
    :options="['Leeks', 'Chard']"
    label="Frozen"
    disabled
    class="mb-6"
  />

  <h3 class="text-body-large mb-2">No options, empty-text</h3>
  <fr-checkbox-group id="empty" :options="[]" label="Seeds" empty-text="No seeds yet" />
</template>

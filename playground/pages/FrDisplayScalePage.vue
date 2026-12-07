<script setup lang="ts">
import { ref } from 'vue';

const scaled = ref(true);
const beds = [
  { name: 'Bed 1', crop: 'Tomatoes', status: 'Watered 2h ago', progress: 70 },
  { name: 'Bed 2', crop: 'Basil', status: 'Needs water', progress: 30 },
  { name: 'Bed 3', crop: 'Beans', status: 'Harvest in 4 days', progress: 90 },
];
</script>

<template>
  <h2 class="text-headline-small mb-4">FrDisplayScale</h2>
  <p class="text-medium-emphasis mb-6">
    Shows what it holds larger, for a wallboard read from across a room: text, icons and progress
    bars grow with the window's width. Turn it off to compare.
  </p>
  <fr-checkbox v-model="scaled" label="Inside an FrDisplayScale" class="mb-4" />
  <component :is="scaled ? 'fr-display-scale' : 'div'" id="scale">
    <fr-text id="heading" variant="h4" class="mb-3">The garden today</fr-text>
    <fr-grid :max-columns="3">
      <fr-card v-for="bed in beds" :key="bed.name" :title="bed.name" :subtitle="bed.crop">
        <fr-inline gap="small" class="mb-2">
          <fr-icon icon="mdi-water" color="info" />
          <fr-text id="status" variant="body2">{{ bed.status }}</fr-text>
        </fr-inline>
        <fr-progress-bar :model-value="bed.progress" color="primary" />
        <fr-text variant="caption" class="mt-2">Updated at 09:00</fr-text>
      </fr-card>
    </fr-grid>
  </component>
</template>

<script setup lang="ts">
const crops = ['Tomatoes', 'Basil', 'Beans', 'Courgettes', 'Leeks', 'Chard', 'Garlic', 'Peas'];
const beds = ['Bed 1', 'Bed 2', 'Bed 3', 'Bed 4', 'Bed 5'];
</script>

<template>
  <h2 class="text-headline-small mb-4">FrInline</h2>
  <p class="text-medium-emphasis mb-6">
    Custom: lays its children out side by side, 12px apart, centred vertically.
  </p>

  <h3 class="text-body-large mb-2">Defaults: 12px apart, centred</h3>
  <fr-inline id="plain" class="mb-6">
    <fr-avatar color="primary">EH</fr-avatar>
    <span>North bed</span>
    <fr-chip label="Sown" />
  </fr-inline>

  <h3 class="text-body-large mb-2">gap small, align start</h3>
  <fr-inline id="small" gap="small" align="start" class="mb-6">
    <fr-surface bordered padding="small" style="height: 64px">Tall</fr-surface>
    <fr-surface bordered padding="small">Short</fr-surface>
    <fr-surface bordered padding="small">Short</fr-surface>
  </fr-inline>

  <h3 class="text-body-large mb-2">justify space-between</h3>
  <fr-inline id="between" justify="space-between" class="mb-6">
    <span>Greenhouse</span>
    <fr-inline gap="small">
      <fr-btn label="Cancel" variant="text" />
      <fr-btn label="Save" color="primary" />
    </fr-inline>
  </fr-inline>

  <h3 class="text-body-large mb-2">wrap: the chips wrap onto more rows</h3>
  <fr-inline id="wrapped" wrap gap="small" class="mb-6" style="max-width: 320px">
    <fr-chip v-for="crop in crops" :key="crop" :label="crop" />
  </fr-inline>

  <h3 class="text-body-large mb-2">grow: the children share each line's spare width</h3>
  <fr-inline id="grow" grow wrap gap="small" style="max-width: 480px">
    <fr-card v-for="bed in beds" :key="bed" :title="bed" bordered padding="small" />
  </fr-inline>
</template>

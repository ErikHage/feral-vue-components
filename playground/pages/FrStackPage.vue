<script setup lang="ts">
const tasks = [
  'Sow tomatoes',
  'Water the greenhouse',
  'Prune the orchard',
  'Turn the compost',
  'Net the brassicas',
  'Lift the garlic',
  'Cut back the herbs',
  'Mend the cold frame',
];
</script>

<template>
  <h2 class="text-headline-small mb-4">FrStack</h2>
  <p class="text-medium-emphasis mb-6">
    Custom: lays its children out one under the other, 12px apart, each as wide as the stack.
    <code>max-width</code> and <code>min-height</code> take pixels or any CSS length.
  </p>

  <h3 class="text-body-large mb-2">Defaults: 12px apart, stretched, max-width 480</h3>
  <fr-stack id="plain" :max-width="480" class="mb-6">
    <fr-text-field label="Plot" />
    <fr-text-field label="Crop" />
    <fr-btn label="Save" color="primary" />
  </fr-stack>

  <h3 class="text-body-large mb-2">gap small, align start</h3>
  <fr-stack id="small" gap="small" align="start" class="mb-6">
    <fr-chip label="Sown" />
    <fr-chip label="Growing" />
    <fr-chip label="Harvested" />
  </fr-stack>

  <h3 class="text-body-large mb-2">
    fill and grow-last in a 240px box: the list takes what's left and scrolls
  </h3>
  <fr-surface bordered padding="small" style="height: 240px; max-width: 480px">
    <fr-stack id="filled" fill grow-last gap="small">
      <span class="text-title-small">Tasks</span>
      <fr-text-field label="Filter" />
      <div class="overflow-y-auto">
        <div v-for="task in tasks" :key="task" class="py-1">{{ task }}</div>
      </div>
    </fr-stack>
  </fr-surface>

  <h3 class="text-body-large mt-6 mb-2">
    fill and shrink-last in a 240px box: the list keeps its own height until it runs out of room
  </h3>
  <fr-inline align="start">
    <fr-surface bordered padding="small" style="height: 240px; width: 240px">
      <fr-stack id="short" fill shrink-last gap="small">
        <span class="text-title-small">Short list</span>
        <div id="short-list" class="overflow-y-auto border rounded">
          <div v-for="task in tasks.slice(0, 3)" :key="task" class="pa-1">{{ task }}</div>
        </div>
      </fr-stack>
    </fr-surface>
    <fr-surface bordered padding="small" style="height: 240px; width: 240px">
      <fr-stack id="long" fill shrink-last gap="small">
        <span class="text-title-small">Long list</span>
        <div id="long-list" class="overflow-y-auto border rounded">
          <div v-for="task in tasks" :key="task" class="pa-1">{{ task }}</div>
        </div>
      </fr-stack>
    </fr-surface>
  </fr-inline>

  <h3 class="text-body-large mt-6 mb-2">min-height 160</h3>
  <fr-stack id="tall" :min-height="160" class="border rounded pa-2">
    <span>At least 160px tall</span>
  </fr-stack>
</template>

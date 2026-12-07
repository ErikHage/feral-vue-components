<script setup lang="ts">
const plants = [
  { name: 'Tomato', plantId: 1, plantings: 3, icon: 'mdi-fruit-cherries' },
  { name: 'Basil', plantId: 2, plantings: 1, icon: 'mdi-leaf' },
  { name: 'Squash', plantId: 3, plantings: 2, icon: 'mdi-sprout' },
];
</script>

<template>
  <h2 class="text-headline-small mb-4">FrList</h2>
  <p class="text-medium-emphasis mb-6">
    A compact list of the rows in its default slot. <code>padding="none"</code> runs them to the
    edges; <code>nav</code> rounds and insets them.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Written rows, lines="two" (as the apps use it)</h3>
      <fr-list id="written" lines="two">
        <fr-list-item title="Activity type" subtitle="Watering" />
        <fr-list-item title="Recurrence" subtitle="Every 3 days" />
        <fr-list-item title="Date(s)" subtitle="1 May – 30 Sep" />
      </fr-list>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Headers, a divider, icons and detail</h3>
      <fr-list id="grouped">
        <fr-list-header title="Fruit" />
        <fr-list-item
          v-for="plant in plants.slice(0, 1)"
          :key="plant.plantId"
          :title="plant.name"
          :icon="plant.icon"
          :detail="`${plant.plantings} planted`"
        />
        <fr-divider />
        <fr-list-header title="Herbs and squash" />
        <fr-list-item
          v-for="plant in plants.slice(1)"
          :key="plant.plantId"
          :title="plant.name"
          :icon="plant.icon"
          :detail="`${plant.plantings} planted`"
        />
      </fr-list>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">padding="none" in a card with padding="none"</h3>
      <fr-card id="flush-card" title="Plants" padding="none" bordered>
        <fr-list id="flush" padding="none">
          <fr-list-item v-for="plant in plants" :key="plant.plantId" :title="plant.name" />
        </fr-list>
      </fr-card>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">nav</h3>
      <fr-list id="nav" nav>
        <fr-list-item icon="mdi-sprout" title="Garden" active />
        <fr-list-item icon="mdi-calendar" title="Years" />
      </fr-list>
    </fr-col>
  </fr-row>
</template>

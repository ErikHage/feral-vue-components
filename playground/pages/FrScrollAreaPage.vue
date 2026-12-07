<script setup lang="ts">
const lines = Array.from(
  { length: 40 },
  (_, index) => `Line ${index + 1}: watered bed ${index % 7}`,
);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrScrollArea</h2>
  <p class="text-medium-emphasis mb-6">
    Scrolls its content within it: down past <code>max-height</code> or <code>height</code>, and
    across when wider. A <code>label</code> makes it a region in the tab order.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-card title="max-height 200, labelled">
        <fr-scroll-area id="log" :max-height="200" label="Watering log">
          <p v-for="line in lines" :key="line">{{ line }}</p>
        </fr-scroll-area>
      </fr-card>
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-card title="height 30vh, a wide chart">
        <fr-scroll-area id="wide" height="30vh">
          <div
            id="wide-content"
            style="
              width: 1600px;
              height: 100%;
              background: linear-gradient(
                90deg,
                rgb(var(--v-theme-primary)),
                rgb(var(--v-theme-success))
              );
            "
          />
        </fr-scroll-area>
      </fr-card>
    </fr-col>
  </fr-row>
</template>

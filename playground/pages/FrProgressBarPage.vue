<script setup lang="ts">
import { ref } from 'vue';

const loading = ref(true);
const phases = [
  { value: 42, color: 'success', label: 'Build' },
  { value: 18, color: 'info', label: 'Test' },
  { value: 7, color: 'warning', label: 'Deploy' },
  { value: 0.4, color: 'danger', label: 'Rollback' },
];
</script>

<template>
  <h2 class="text-headline-small mb-4">FrProgressBar</h2>
  <p class="text-medium-emphasis mb-6">
    A bar filled to <code>value</code> (0 to 100), primary, 4px tall and rounded unless told
    otherwise; or <code>segments</code>, parts of one whole side by side.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Plain, value 40</h3>
      <fr-progress-bar id="plain" :value="40" label="Upload" />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        Indeterminate
        <fr-btn
          size="small"
          variant="text"
          :label="loading ? 'Stop' : 'Start'"
          @click="loading = !loading"
        />
      </h3>
      <fr-progress-bar id="loading" :indeterminate="loading" label="Loading" />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">With the slot, success, 20px</h3>
      <fr-progress-bar id="labelled" :value="25" color="success" height="20">
        12 of 48
      </fr-progress-bar>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Segments, 8px</h3>
      <fr-progress-bar id="segments" :segments="phases" height="8" />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Contrast, on a coloured card</h3>
      <fr-card color="primary" title="Harvest">
        <fr-progress-bar id="contrast" :value="70" color="contrast" />
      </fr-card>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Pinned to the bottom of a card</h3>
      <fr-card id="pinned-card" title="Saving" class="position-relative">
        <fr-progress-bar id="pinned" indeterminate pinned="bottom" />
      </fr-card>
    </fr-col>
  </fr-row>
</template>

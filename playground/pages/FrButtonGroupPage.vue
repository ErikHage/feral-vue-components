<script setup lang="ts">
import { ref } from 'vue';

const side = ref('');
</script>

<template>
  <h2 class="text-headline-small mb-4">FrButtonGroup</h2>
  <p class="text-medium-emphasis mb-6">
    Related FrBtns joined into one bar, divided, with rounded ends. Each button keeps its own
    <code>color</code> and <code>variant</code> but loses its shadow. <code>label</code> names the
    group for assistive technology.
  </p>
  <h3 class="text-body-large mb-2">Standard, beside a lone button</h3>
  <div class="d-flex flex-wrap align-center ga-4 mb-6">
    <fr-button-group id="group-session" label="Session actions">
      <fr-btn color="neutral" icon="mdi-restore" label="Reset" />
      <fr-btn color="neutral" icon="mdi-lan-disconnect" label="Disconnect" />
      <fr-btn color="danger" icon="mdi-pause" label="Suspend" />
    </fr-button-group>
    <fr-btn id="btn-lone" label="A lone button" />
  </div>
  <h3 class="text-body-large mb-2">Tonal buttons and size large</h3>
  <div class="d-flex flex-wrap align-center ga-4 mb-6">
    <fr-button-group id="group-tonal" label="View">
      <fr-btn variant="tonal" icon="mdi-view-list" aria-label="List" />
      <fr-btn variant="tonal" icon="mdi-view-grid" aria-label="Grid" />
    </fr-button-group>
    <fr-button-group id="group-large" label="Large actions" size="large">
      <fr-btn label="Save" />
      <fr-btn label="Publish" />
    </fr-button-group>
    <fr-btn size="large" label="Large lone" />
  </div>
  <h3 class="text-body-large mb-2">full-width</h3>
  <div style="max-width: 400px" class="mb-2">
    <fr-button-group id="group-full" label="Ticket" full-width>
      <fr-btn color="danger" label="Sell" @click="side = 'Sell'" />
      <fr-btn color="success" label="Buy" @click="side = 'Buy'" />
    </fr-button-group>
  </div>
  <p id="group-side" class="text-body-medium">Picked: {{ side || 'nothing' }}</p>
</template>

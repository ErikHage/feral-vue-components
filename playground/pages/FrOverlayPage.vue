<script setup lang="ts">
import { ref } from 'vue';
import type { FrOverlayLocation } from '../../src';

const shown = ref(false);
const location = ref<FrOverlayLocation>('bottom-end');
const backdrop = ref(false);
const clearOfShell = ref(true);
const fadeOnHover = ref(true);
const clicks = ref(0);

const locations: FrOverlayLocation[] = [
  'center',
  'top-start',
  'top-end',
  'bottom-start',
  'bottom-end',
];
</script>

<template>
  <h2 class="text-headline-small mb-4">FrOverlay</h2>
  <p class="text-medium-emphasis mb-6">
    Holds something over the whole window, such as a stamp or a mascot on a wallboard. Clicks pass
    through it.
  </p>
  <fr-stack>
    <fr-inline>
      <fr-toggle-switch id="shown" v-model="shown" label="Show the overlay" />
      <fr-toggle-switch id="backdrop" v-model="backdrop" label="backdrop" />
      <fr-toggle-switch id="clear" v-model="clearOfShell" label="clear-of-shell" />
      <fr-toggle-switch id="fade" v-model="fadeOnHover" label="fade-on-hover" />
    </fr-inline>
    <fr-chip-group
      id="location"
      v-model="location"
      :options="locations.map((value) => ({ label: value, value }))"
      aria-label="Location"
    />
    <fr-inline>
      <fr-btn id="beneath" label="A button beneath it" @click="clicks++" />
      <span
        >Clicks: <span id="clicks">{{ clicks }}</span></span
      >
    </fr-inline>
  </fr-stack>
  <fr-overlay
    v-if="shown"
    id="overlay"
    :location="location"
    :backdrop="backdrop"
    :clear-of-shell="clearOfShell"
    :fade-on-hover="fadeOnHover"
  >
    <fr-card id="stamp" raised padding="small" class="ma-6">
      <fr-text variant="h5" class="text-success">Harvest done</fr-text>
    </fr-card>
  </fr-overlay>
</template>

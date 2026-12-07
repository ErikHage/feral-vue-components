<script setup lang="ts">
import { ref } from 'vue';
import type { FrFabLocation } from '../../src';

const locations: FrFabLocation[] = ['bottom-end', 'bottom-start', 'top-end', 'top-start'];
const location = ref<FrFabLocation>('bottom-end');
const extended = ref(false);
const shown = ref(true);
const clicks = ref(0);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrFab</h2>
  <p class="text-medium-emphasis mb-6">
    A floating action button, fixed in a corner of the window, clear of the app bar and the
    navigation drawer. <code>icon</code> and <code>label</code> are required: the label names the
    button, and <code>extended</code> shows it beside the icon. <code>v-model</code> shows and hides
    it. Its id and click handler land on the button.
  </p>
  <fr-stack>
    <fr-inline>
      <fr-btn
        v-for="corner in locations"
        :id="`corner-${corner}`"
        :key="corner"
        :variant="corner === location ? 'filled' : 'tonal'"
        :label="corner"
        @click="location = corner"
      />
    </fr-inline>
    <fr-inline>
      <fr-toggle-switch id="extended" v-model="extended" label="extended" />
      <fr-toggle-switch id="shown" v-model="shown" label="v-model (shown)" />
    </fr-inline>
    <p>Clicked {{ clicks }} times.</p>
  </fr-stack>
  <fr-fab
    id="add-plot"
    v-model="shown"
    icon="mdi-plus"
    label="Add a plot"
    :extended="extended"
    :location="location"
    @click="clicks++"
  />
</template>

<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrSplitter's props,
  model and slots on an imported FrSplitter. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrCard, FrSplitter } from '../../src';

const share = ref(30);
</script>

<template>
  <fr-splitter v-model="share" label="Instruments" :min="20" :max="80" height="70vh">
    <template #first><fr-card title="Instruments" /></template>
    <template #second><fr-card title="Chart" /></template>
  </fr-splitter>
  <fr-splitter direction="column" label="Log" :height="480" @update:model-value="share = $event" />

  <!-- @vue-expect-error a splitter's direction is row or column -->
  <fr-splitter direction="horizontal" label="Log" />
  <!-- @vue-expect-error a splitter's share is a number -->
  <fr-splitter model-value="50" label="Log" />
  <!-- @vue-expect-error a splitter needs a label -->
  <fr-splitter />
</template>

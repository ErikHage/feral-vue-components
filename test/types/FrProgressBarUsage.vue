<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrProgressBar's
  own props on an imported FrProgressBar. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import {
  FrProgressBar,
  type FrProgressBarColor,
  type FrProgressBarPinned,
  type FrProgressBarSegment,
} from '../../src';

const color: FrProgressBarColor = 'contrast';
const pinned: FrProgressBarPinned = 'bottom';
const phases: FrProgressBarSegment[] = [
  { value: 3, color: 'success', label: 'Build' },
  { value: 1 },
];
</script>

<template>
  <fr-progress-bar :value="40" color="success" height="20" label="Upload">40%</fr-progress-bar>
  <fr-progress-bar indeterminate :color="color" :pinned="pinned" />
  <fr-progress-bar :segments="phases" :height="8" label="Run" />

  <!-- @vue-expect-error a progress bar's indeterminate is a boolean -->
  <fr-progress-bar :indeterminate="'yes'" />
  <!-- @vue-expect-error a progress bar's value is a number -->
  <fr-progress-bar value="40" />
  <!-- @vue-expect-error a progress bar's height is pixels -->
  <fr-progress-bar height="1rem" />
  <!-- @vue-expect-error a progress bar is pinned to the top or bottom -->
  <fr-progress-bar pinned="left" />
  <!-- @vue-expect-error a segment needs a value -->
  <fr-progress-bar :segments="[{ label: 'Build' }]" />
</template>

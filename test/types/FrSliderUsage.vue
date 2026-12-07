<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrSlider's own
  props on an imported FrSlider. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrSlider, type FrSliderColor, type FrSliderTicks } from '../../src';

const spacing = ref(30);
const color: FrSliderColor = 'success';
const ticks: FrSliderTicks = { 1: 'One', 2: 'Two', 3: 'Three' };

function save(value: number) {
  spacing.value = value;
}
</script>

<template>
  <fr-slider v-model="spacing" label="Spacing" :min="10" :max="90" :step="5" @end="save" />
  <fr-slider :model-value="2" :ticks="ticks" :min="1" :max="3" :color="color" width="320" />
  <fr-slider :ticks="[0, 50, 100]" label-icon="mdi-ruler" description="In centimetres" disabled />

  <!-- @vue-expect-error a slider's value is a number -->
  <fr-slider model-value="30" />
  <!-- @vue-expect-error a slider's ticks are values or labelled values -->
  <fr-slider :ticks="5" />
</template>

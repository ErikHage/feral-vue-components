<script setup lang="ts">
import { ref } from 'vue';

const spacing = ref(30);
const saved = ref<number>();
const size = ref(2);
const sizes = { 1: 'Small', 2: 'Medium', 3: 'Large' };
</script>

<template>
  <h2 class="text-headline-small mb-4">FrSlider</h2>
  <p class="text-medium-emphasis mb-6">
    A number between <code>min</code> and <code>max</code>, its label above it as every feral
    field's. Compact and primary.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        Spacing <span id="spacing">{{ spacing }}</span>, saved on end
        <span id="saved">{{ saved ?? '-' }}</span>
      </h3>
      <fr-slider
        id="spacing-slider"
        v-model="spacing"
        label="Spacing"
        description="In centimetres"
        :min="10"
        :max="90"
        :step="5"
        @end="saved = $event"
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Labelled ticks (size {{ size }})</h3>
      <fr-slider
        id="size-slider"
        v-model="size"
        label="Bed size"
        label-icon="mdi-ruler"
        :min="1"
        :max="3"
        :ticks="sizes"
        color="success"
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Plain ticks, 320px wide</h3>
      <fr-slider
        id="ticks-slider"
        :model-value="50"
        label="Fill"
        :ticks="[0, 25, 50, 75, 100]"
        :step="25"
        width="320"
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Disabled, beside a text field</h3>
      <fr-inline>
        <fr-text-field label="Name" model-value="Bed 1" />
        <fr-slider :model-value="40" label="Shade" disabled />
      </fr-inline>
    </fr-col>
  </fr-row>
</template>

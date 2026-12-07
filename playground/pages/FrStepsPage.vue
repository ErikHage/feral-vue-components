<script setup lang="ts">
import { computed, ref } from 'vue';

const wizard = [
  { value: 'plot', label: 'Plot', hint: 'Where it grows' },
  { value: 'crop', label: 'Crop', hint: 'What grows' },
  { value: 'dates', label: 'Dates', hint: 'When to sow' },
  { value: 'review', label: 'Review', hint: 'Check and save' },
];
const step = ref('crop');
const stepIndex = computed(() => wizard.findIndex((item) => item.value === step.value));

function move(by: number) {
  step.value = wizard[stepIndex.value + by]?.value ?? step.value;
}

// Only the steps already reached can be picked
const reached = computed(() =>
  wizard.map((item, index) => ({ ...item, ahead: index > stepIndex.value })),
);

const order = ref('Packed');
const many = ['Ordered', 'Paid', 'Picked', 'Packed', 'Shipped', 'Out for delivery', 'Delivered'];
</script>

<template>
  <h2 class="text-headline-small mb-4">FrSteps</h2>
  <p class="text-medium-emphasis mb-6">
    Custom: the steps of a process in order, each done (a green tick), current (primary) or still to
    come (grey, numbered), with a connector between them. <code>v-model</code> holds the current
    step's value, and picking a step emits its value, unless <code>readonly</code>.
  </p>

  <h3 class="text-body-large mb-2">A wizard: option-description, Back and Next</h3>
  <fr-surface bordered class="mb-6">
    <fr-steps
      id="wizard"
      v-model="step"
      :steps="wizard"
      option-description="hint"
      id-prefix="wizard-"
      aria-label="New planting"
    />
    <fr-inline justify="end" class="mt-6">
      <fr-btn label="Back" variant="text" :disabled="stepIndex === 0" @click="move(-1)" />
      <fr-btn label="Next" :disabled="stepIndex === wizard.length - 1" @click="move(1)" />
    </fr-inline>
  </fr-surface>

  <h3 class="text-body-large mb-2">option-disabled: only steps already reached</h3>
  <fr-steps
    id="reached"
    v-model="step"
    :steps="reached"
    :option-disabled="(item) => item.ahead"
    class="mb-6"
  />

  <h3 class="text-body-large mb-2">Seven plain values, readonly: connectors shrink to fit</h3>
  <fr-steps id="many" :model-value="order" :steps="many" readonly class="mb-6" />

  <h3 class="text-body-large mb-2">orientation vertical, as a side rail</h3>
  <fr-sidebar id="rail">
    <template #aside>
      <fr-steps v-model="step" :steps="wizard" option-description="hint" orientation="vertical" />
    </template>
    <fr-surface bordered>Step: {{ step }}</fr-surface>
  </fr-sidebar>
</template>

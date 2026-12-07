<script setup lang="ts">
import { ref } from 'vue';

const range = ref('week');
const ranges = [
  { key: 'day', title: 'Day' },
  { key: 'week', title: 'Week' },
  { key: 'month', title: 'Month' },
  { key: 'year', title: 'Year', locked: true },
];
const days = ref<string[]>(['Mon']);
const view = ref<string>();
const unit = ref('cm');
</script>

<template>
  <h2 class="text-headline-small mb-4">FrSegmentedControl</h2>
  <p class="text-medium-emphasis mb-6">
    A few options side by side in one bar, the picked one filled primary, its label above it.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        Objects, one disabled (range: <span id="range">{{ range }}</span>)
      </h3>
      <fr-segmented-control
        id="ranges"
        v-model="range"
        :options="ranges"
        option-label="title"
        option-value="key"
        option-disabled="locked"
        id-prefix="range-"
        label="Range"
        description="Of the chart"
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Multiple, small ({{ days.join(', ') || 'none' }})</h3>
      <fr-segmented-control
        id="days"
        v-model="days"
        :options="['Mon', 'Tue', 'Wed', 'Thu', 'Fri']"
        label="Days"
        size="small"
        multiple
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Clearable, large, icons (view: {{ view ?? 'none' }})</h3>
      <fr-segmented-control
        id="view"
        v-model="view"
        :options="[
          { label: 'List', value: 'list', icon: 'mdi-view-list' },
          { label: 'Grid', value: 'grid', icon: 'mdi-view-grid' },
        ]"
        label="View"
        size="large"
        clearable
      >
        <template #option="{ option }">
          <fr-icon :icon="(option as { icon: string }).icon" />
        </template>
      </fr-segmented-control>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Field height, beside a text field and a button</h3>
      <fr-inline id="field-row" align="start">
        <fr-text-field label="Spacing" model-value="30" width="120" />
        <fr-segmented-control
          id="unit"
          v-model="unit"
          :options="['cm', 'in']"
          label="Unit"
          field-height
        />
        <fr-btn label="Save" field-height />
      </fr-inline>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Beside a standard FrBtn, no label, disabled</h3>
      <fr-inline id="btn-row" align="center">
        <fr-segmented-control :options="['A', 'B']" model-value="A" aria-label="Letter" disabled />
        <fr-btn label="Go" />
      </fr-inline>
    </fr-col>
  </fr-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { FrDateRange, FrDateRangePreset } from '../../src';

const season = ref<FrDateRange>(['2026-03-01', '2026-05-15']);
const report = ref<FrDateRange>([]);
const presets: FrDateRangePreset[] = [
  { label: 'November', range: ['2026-11-01', '2026-11-30'] },
  { label: 'Last 7 days', range: ['2026-11-29', '2026-12-05'] },
  { label: 'Next month', range: ['2027-01-01', '2027-01-31'] },
];
const insideSeason = ref<FrDateRange>(['2026-04-01', '2026-06-30']);
const insideEmpty = ref<FrDateRange>([]);
const narrow = ref<FrDateRange>(['2025-11-28', '2026-11-30']);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrDateRangeField</h2>
  <p class="text-medium-emphasis mb-6">
    A field showing a range of days, picked from a calendar that opens under it: the first click
    starts the range and the second ends it. v-model is <code>[start, end]</code> as YYYY-MM-DD.
    Presets past <code>min</code> or <code>max</code> are off.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-date-range-field
        id="season"
        v-model="season"
        label="Sowing season"
        description="When the first and last seeds go in"
        clearable
      />
      <p class="text-body-small text-medium-emphasis mt-2">v-model: {{ season }}</p>
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-date-range-field
        id="report"
        v-model="report"
        label="Report period"
        placeholder="Pick a range"
        :presets="presets"
        min="2026-06-01"
        max="2026-12-31"
        required
      />
      <p class="text-body-small text-medium-emphasis mt-2">v-model: {{ report }}</p>
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-date-range-field
        label="Locked"
        readonly
        :model-value="['2026-01-01', '2026-01-31']"
        size="large"
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-date-range-field label="Disabled" disabled size="small" />
    </fr-col>
  </fr-row>
  <h3 class="text-title-medium mt-8 mb-2">Too narrow for the range</h3>
  <p class="text-medium-emphasis mb-4">
    A range that doesn't fit ends in an ellipsis. The whole of it is in a tooltip, and above the
    open calendar.
  </p>
  <fr-date-range-field id="narrow" v-model="narrow" label="Dates" :width="200" clearable />
  <h3 class="text-title-medium mt-8 mb-2">Label inside</h3>
  <p class="text-medium-emphasis mb-4">
    <code>label-position="inside"</code> puts the label in the field: in place of the value while it
    is empty, and at the top edge once it holds one. The icon and required mark go with it; the
    description stays above. <code>FrFieldDefaultsProvider</code> or the plugin's
    <code>labelPosition</code> sets it for many fields.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-date-range-field
        id="inside-season"
        v-model="insideSeason"
        label="Season"
        label-position="inside"
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-date-range-field
        id="inside-empty"
        v-model="insideEmpty"
        label="Report"
        label-position="inside"
        clearable
      />
    </fr-col>
  </fr-row>
</template>

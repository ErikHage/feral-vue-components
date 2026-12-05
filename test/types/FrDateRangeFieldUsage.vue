<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get
  FrDateRangeField's own props on an imported FrDateRangeField. GlobalComponentsUsage.vue covers
  the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrDateRangeField, type FrDateRange, type FrDateRangePreset } from '../../src';

const season = ref<FrDateRange>([]);
const presets: FrDateRangePreset[] = [{ label: 'March', range: ['2026-03-01', '2026-03-31'] }];
</script>

<template>
  <fr-date-range-field
    v-model="season"
    label="Season"
    :presets="presets"
    min="2026-01-01"
    max="2026-12-31"
    clearable
    required
    size="small"
  />

  <!-- @vue-expect-error the range is [start, end] or [] -->
  <fr-date-range-field :model-value="['2026-03-01']" />
  <!-- @vue-expect-error a preset's range is [start, end] -->
  <fr-date-range-field :presets="[{ label: 'March' }]" />
  <!-- @vue-expect-error size is 'small', 'large' or unset -->
  <fr-date-range-field size="x-large" />
</template>

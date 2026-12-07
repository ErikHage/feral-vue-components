<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get
  FrSegmentedControl's own props, with the option readers and the option slot typed by the
  options, on an imported FrSegmentedControl. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrSegmentedControl, type FrSegmentedControlSize } from '../../src';

interface Range {
  key: string;
  title: string;
  locked: boolean;
}

const ranges: Range[] = [{ key: 'day', title: 'Day', locked: false }];
const range = ref('day');
const size: FrSegmentedControlSize = 'small';
</script>

<template>
  <fr-segmented-control
    v-model="range"
    :options="ranges"
    :option-label="(option) => option.title"
    option-value="key"
    :option-disabled="(option) => option.locked"
    id-prefix="range-"
    label="Range"
    description="Of the chart"
    label-icon="mdi-calendar"
    :size="size"
    width="240"
    clearable
    field-height
    disabled
  >
    <template #option="{ option, index }">{{ option.title }} {{ index }}</template>
  </fr-segmented-control>
  <fr-segmented-control :options="['Day', 'Week']" multiple size="large" />

  <!-- @vue-expect-error a segmented control needs its options -->
  <fr-segmented-control label="Range" />
  <!-- @vue-expect-error a segmented control's option reader gets the caller's own option type -->
  <fr-segmented-control :options="ranges" :option-label="(option) => option.name" />
  <fr-segmented-control :options="ranges">
    <template #option="{ option }">
      <!-- @vue-expect-error a segmented control's option slot is typed by the options -->
      {{ option.name }}
    </template>
  </fr-segmented-control>
  <!-- @vue-expect-error a segmented control is small, large or unset -->
  <fr-segmented-control :options="ranges" size="x-small" />
</template>

<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrChartFrame's
  own props, with `height` required. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrChartFrame } from '../../src';
</script>

<template>
  <fr-chart-frame :height="240" label="Latency over the last hour">
    <canvas />
    <template #summary>p99 under 2ms</template>
  </fr-chart-frame>

  <!-- @vue-expect-error height is required: the chart fills it -->
  <fr-chart-frame label="Latency" />
  <!-- @vue-expect-error a chart frame's label is text, read in place of the chart -->
  <fr-chart-frame :height="240" :label="true" />
</template>

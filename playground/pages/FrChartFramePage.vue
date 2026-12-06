<script setup lang="ts">
const latency = [1.2, 1.4, 1.1, 1.8, 1.6, 1.3, 1.9, 1.5, 1.2, 1.4, 1.7, 1.3];
const max = 2;
const points = latency
  .map((ms, n) => `${(n / (latency.length - 1)) * 100},${100 - (ms / max) * 100}`)
  .join(' ');
</script>

<template>
  <h2 class="text-headline-small mb-4">FrChartFrame</h2>
  <p class="text-medium-emphasis mb-6">
    Holds a chart that fills its parent, such as Chart.js with
    <code>maintainAspectRatio</code> off, at a fixed <code>height</code> and the full width.
    <code>label</code> names it as an image; the <code>summary</code> slot holds the figures behind
    it, for screen readers only.
  </p>
  <fr-card title="Latency" bordered>
    <fr-chart-frame
      id="chart-latency"
      :height="200"
      label="Latency over the last hour, p99 under 2ms"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        width="100%"
        height="100%"
        class="text-primary"
      >
        <polyline
          :points="points"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          vector-effect="non-scaling-stroke"
        />
      </svg>
      <template #summary>
        <table>
          <tr>
            <th>Minute</th>
            <th>p99 ms</th>
          </tr>
          <tr v-for="(ms, n) in latency" :key="n">
            <td>{{ (n + 1) * 5 }}</td>
            <td>{{ ms }}</td>
          </tr>
        </table>
      </template>
    </fr-chart-frame>
  </fr-card>
</template>

<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrTimeline's
  props, and its slot typed by the items given. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import { FrTimeline } from '../../src';

interface Run {
  id: number;
  title: string;
  outcome: 'passed' | 'failed';
  tone: string;
}

const runs: Run[] = [{ id: 1, title: 'Nightly', outcome: 'failed', tone: 'danger' }];
</script>

<template>
  <fr-timeline :items="runs" color="tone" status-label="outcome" size="small">
    <template #item="{ item, index }">{{ index }}: {{ item.title }}</template>
  </fr-timeline>
  <fr-timeline
    :items="runs"
    :color="(run) => (run.outcome === 'failed' ? 'danger' : 'success')"
    :status-label="(run) => (run.outcome === 'failed' ? 'Failed' : undefined)"
  />

  <!-- @vue-expect-error a timeline's colour key is one of the items' fields -->
  <fr-timeline :items="runs" color="colour" />
  <!-- @vue-expect-error a timeline's status function is given the item -->
  <fr-timeline :items="runs" :status-label="(run) => run.missing" />
  <!-- @vue-expect-error a timeline's size is only small -->
  <fr-timeline :items="runs" size="large" />
  <fr-timeline :items="runs">
    <template #item="{ item }">
      <!-- @vue-expect-error a timeline's slot item is typed by the items given -->
      {{ item.name }}
    </template>
  </fr-timeline>
</template>

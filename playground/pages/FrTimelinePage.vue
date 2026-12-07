<script setup lang="ts">
interface Run {
  id: number;
  title: string;
  when: string;
  outcome?: 'passed' | 'failed' | 'flaky';
}

const runs: Run[] = [
  { id: 1, title: 'Nightly build', when: '02:00', outcome: 'failed' },
  { id: 2, title: 'Release 4.2', when: '09:30', outcome: 'passed' },
  { id: 3, title: 'Smoke tests', when: '11:15', outcome: 'flaky' },
  { id: 4, title: 'Docs deploy', when: '14:40' },
];

const TONES = { passed: 'success', failed: 'danger', flaky: 'warning' } as const;
const STATUSES = { passed: 'Passed', failed: 'Failed', flaky: 'Flaky' } as const;

function tone(run: Run) {
  return run.outcome && TONES[run.outcome];
}

function status(run: Run) {
  return run.outcome && STATUSES[run.outcome];
}

const steps = [
  { step: 'Sowed', hue: 'green' },
  { step: 'Watered', hue: 'blue' },
  { step: 'Picked', hue: 'orange' },
];
</script>

<template>
  <h2 class="text-headline-small mb-4">FrTimeline</h2>
  <p class="text-medium-emphasis mb-6">
    Wraps <code>VTimeline</code>: events in order down a line, each marked by a dot, every one on
    the same side. <code>color</code> and <code>status-label</code> are a key of the item or a
    function of it; a dot with no colour is a soft grey.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">color and status-label as functions</h3>
      <fr-timeline id="runs" :items="runs" :color="tone" :status-label="status">
        <template #item="{ item }">
          <div class="font-weight-medium">{{ item.title }}</div>
          <div class="text-body-small text-medium-emphasis">{{ item.when }}</div>
        </template>
      </fr-timeline>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">size small, color a key (hue)</h3>
      <fr-timeline id="steps" :items="steps" color="hue" size="small">
        <template #item="{ item, index }">{{ index + 1 }}. {{ item.step }}</template>
      </fr-timeline>
    </fr-col>
  </fr-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const builds = [
  { name: 'Build 38', color: 'success', status: 'Passed' },
  { name: 'Build 39', color: 'danger', status: 'Failed' },
  { name: 'Build 40', color: 'success', status: 'Passed' },
  { name: 'Build 41', color: 'info', status: 'Running', grow: true },
] as const;

const clicks = ref(0);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrTile</h2>
  <p class="text-medium-emphasis mb-6">
    Custom: a small block filled with a colour that says something about it, such as a build's
    status, with its text in the contrasting colour. <code>status-label</code> says what the colour
    means to screen readers. With <code>href</code>, <code>to</code> or <code>@click</code> it is a
    link or a button, and brightens on hover.
  </p>

  <h3 class="text-body-large mb-2">A row of builds: the running one grows</h3>
  <fr-inline id="builds" wrap class="mb-6">
    <fr-tile
      v-for="build in builds"
      :key="build.name"
      :color="build.color"
      :status-label="build.status"
      :grow="'grow' in build"
    >
      <fr-text variant="subtitle2" as="span" weight="bold">{{ build.name }}</fr-text>
      <fr-text variant="caption" muted>{{ build.status }}</fr-text>
    </fr-tile>
  </fr-inline>

  <h3 class="text-body-large mb-2">Tonal, and padding small and none</h3>
  <fr-inline id="tonal" wrap class="mb-6">
    <fr-tile color="success" variant="tonal">Tonal success</fr-tile>
    <fr-tile color="purple" variant="tonal" padding="xx-small">Tonal purple, xx-small</fr-tile>
    <fr-tile color="neutral" padding="xx-small">Neutral, xx-small</fr-tile>
    <fr-tile color="warning" padding="none">None</fr-tile>
  </fr-inline>

  <h3 class="text-body-large mb-2">Marks: dimmed, dashed, striped, taped</h3>
  <fr-inline id="marks" wrap class="mb-6">
    <fr-tile color="success" dimmed>Dimmed</fr-tile>
    <fr-tile color="info" dashed>Dashed</fr-tile>
    <fr-tile color="info" variant="tonal" dashed>Dashed tonal</fr-tile>
    <fr-tile color="warning" striped>Striped</fr-tile>
    <fr-tile color="neutral" striped>Striped neutral</fr-tile>
    <fr-tile color="primary" taped>Taped</fr-tile>
  </fr-inline>

  <h3 class="text-body-large mb-2">share: bars sized by their value</h3>
  <fr-stack id="shares" gap="small" class="mb-6">
    <fr-tile color="teal" padding="xx-small" :share="80">Tomatoes 80%</fr-tile>
    <fr-tile color="teal" padding="xx-small" :share="45">Beans 45%</fr-tile>
    <fr-tile color="teal" padding="xx-small" :share="20">Leeks 20%</fr-tile>
  </fr-stack>

  <h3 class="text-body-large mb-2">wide: a whole line of a wrapping row</h3>
  <fr-inline id="wide" wrap class="mb-6">
    <fr-tile color="success">Build 40</fr-tile>
    <fr-tile color="danger" wide status-label="Failed">
      Build 39 failed: 3 tests in the acceptance suite
    </fr-tile>
    <fr-tile color="success">Build 38</fr-tile>
  </fr-inline>

  <h3 class="text-body-large mb-2">fill: the full height of what holds it</h3>
  <div id="fill" class="mb-6" style="height: 96px; width: 200px">
    <fr-tile color="indigo" fill>A box of fixed size</fr-tile>
  </div>

  <h3 class="text-body-large mb-2">Interactive: a link, a router link and a button</h3>
  <fr-inline id="interactive" wrap class="mb-6">
    <fr-tile id="link" color="info" href="https://vuetifyjs.com">Opens in a new tab</fr-tile>
    <fr-tile id="route" color="primary" to="/fr-card">Goes to FrCard</fr-tile>
    <fr-tile id="button" color="success" @click="clicks++">Clicked {{ clicks }} times</fr-tile>
    <fr-tile id="static" color="danger">Not interactive: no hover</fr-tile>
  </fr-inline>

  <h3 class="text-body-large mb-2">Text buttons take the tile's colour</h3>
  <fr-inline id="buttons" wrap>
    <fr-tile color="danger" padding="xx-small">
      <fr-inline gap="small">
        <span>Build 39</span>
        <fr-btn label="Retry" variant="text" size="small" />
        <fr-icon-btn icon="mdi-open-in-new" label="Open build 39" size="small" />
      </fr-inline>
    </fr-tile>
  </fr-inline>
</template>

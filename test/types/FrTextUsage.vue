<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrText's props.
  GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrText } from '../../src';
</script>

<template>
  <fr-text variant="h1" as="div" weight="semibold" color="primary" align="center">Title</fr-text>
  <fr-text variant="caption" muted truncate="start" :max-width="200" :lines="2">Path</fr-text>
  <fr-text color="my-brand" truncate uppercase strike italic link monospace tabular>Run</fr-text>
  <fr-text break-words keep-lines>Notes</fr-text>
  <fr-text as="span" to="/plots">Plots</fr-text>
  <fr-text :to="{ name: 'plot', params: { id: 3 } }">Plot 3</fr-text>

  <!-- @vue-expect-error not one of the variants -->
  <fr-text variant="body3" />
  <!-- @vue-expect-error not one of the weights -->
  <fr-text weight="heavy" />
  <!-- @vue-expect-error not one of the alignments -->
  <fr-text align="left" />
  <!-- @vue-expect-error truncate is a boolean or 'start' -->
  <fr-text truncate="end" />
  <!-- @vue-expect-error lines is a number -->
  <fr-text lines="2" />
  <!-- @vue-expect-error to is a route, not a number -->
  <fr-text :to="42" />
</template>

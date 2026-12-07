<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrTile's props
  on an imported FrTile. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrTile } from '../../src';
</script>

<template>
  <fr-tile color="success" status-label="Passed">Build 41</fr-tile>
  <fr-tile color="teal" variant="tonal" padding="small" dimmed dashed striped taped>Queued</fr-tile>
  <fr-tile color="info" href="https://ci.example" target="_self" :share="40" grow wide fill />
  <fr-tile color="primary" :to="{ path: '/builds' }" padding="none" />

  <!-- @vue-expect-error a tile's variant is filled or tonal -->
  <fr-tile color="success" variant="outlined" />
  <!-- @vue-expect-error a tile's padding is none, small or medium -->
  <fr-tile color="success" padding="large" />
  <!-- @vue-expect-error a tile's share is a number -->
  <fr-tile color="success" share="40" />
</template>

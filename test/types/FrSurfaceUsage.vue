<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrSurface's props
  on an imported FrSurface. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrSurface } from '../../src';
</script>

<template>
  <fr-surface padding="small" raised bordered color="success" accent="danger" label="Failures">
    Plants
  </fr-surface>
  <fr-surface padding="none" transparent floating sticky="bottom" height="30vh" />

  <!-- @vue-expect-error a surface's padding is none, small, medium or large -->
  <fr-surface padding="default" />
  <!-- @vue-expect-error a surface is only pinned to the bottom -->
  <fr-surface pinned="top" />
  <!-- @vue-expect-error a surface is only pinned to the bottom -->
  <fr-surface sticky="top" />
  <!-- @vue-expect-error a surface is raised or not -->
  <fr-surface raised="2" />
</template>

<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrContainer's
  props on an imported FrContainer. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrContainer } from '../../src';
</script>

<template>
  <fr-container :fluid="false">Capped</fr-container>
  <fr-container :max-width="420" fill-height>Sign in</fr-container>
  <fr-container max-width="40rem">Narrow</fr-container>

  <!-- @vue-expect-error an FrContainer's fluid is on or off, never a word -->
  <fr-container :fluid="'yes'" />
  <!-- @vue-expect-error fill-height is a switch, not a length -->
  <fr-container :fill-height="400" />
</template>

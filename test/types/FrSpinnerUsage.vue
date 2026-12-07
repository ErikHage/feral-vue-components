<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrSpinner's props
  on an imported FrSpinner. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrSpinner } from '../../src';
</script>

<template>
  <fr-spinner />
  <fr-spinner size="100" color="success" label="Loading plants" />
  <fr-spinner :size="20" color="contrast" thin />
  <fr-spinner size="x-large" />

  <!-- @vue-expect-error a spinner's size is pixels or small, large or x-large -->
  <fr-spinner size="huge" />
  <!-- @vue-expect-error a spinner's thin is a boolean -->
  <fr-spinner thin="2" />
</template>

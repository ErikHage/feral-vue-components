<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrStamp's props
  on an imported FrStamp. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrStamp } from '../../src';
</script>

<template>
  <fr-stamp text="Embargo" />
  <fr-stamp color="success" src="/board.png" alt="Wallboard" :width="320">Approved</fr-stamp>
  <fr-stamp text="Draft" color="info" src="/board.png" alt="Wallboard" width="20rem" />

  <!-- @vue-expect-error a stamp's colour is danger, warning, success or info -->
  <fr-stamp text="Done" color="green" />
  <!-- @vue-expect-error a stamp's width is pixels or a CSS length -->
  <fr-stamp text="Done" src="/board.png" alt="Wallboard" :width="true" />
</template>

<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrCopyField's
  props. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrCopyField } from '../../src';
</script>

<template>
  <fr-copy-field text="a1b2c3d4e5f6" truncate tooltip :start-length="4" :end-length="0" />
  <fr-copy-field text="a1b2" show-button="always" />

  <!-- @vue-expect-error text is required -->
  <fr-copy-field truncate />
  <!-- @vue-expect-error start-length is a number -->
  <fr-copy-field text="a1b2" start-length="4" />
  <!-- @vue-expect-error show-button is hover or always -->
  <fr-copy-field text="a1b2" show-button="never" />
</template>

<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrInline's props.
  GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrBtn, FrInline } from '../../src';
</script>

<template>
  <fr-inline gap="small" align="baseline" justify="space-between" wrap grow>
    <fr-btn text="Cancel" />
    <fr-btn text="Save" />
  </fr-inline>

  <!-- @vue-expect-error gap is 'small' or unset -->
  <fr-inline gap="large" />
  <!-- @vue-expect-error not one of the alignments -->
  <fr-inline align="middle" />
  <!-- @vue-expect-error not one of the justifications -->
  <fr-inline justify="between" />
</template>

<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrProse's props
  on an imported FrProse. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrProse, type FrProseVariant } from '../../src';

const variant: FrProseVariant = 'body1';
const rendered = '<p>Water <strong>well</strong>.</p>';
</script>

<template>
  <fr-prose>
    <h2>Planting</h2>
    <p>Water well.</p>
  </fr-prose>
  <fr-prose :variant="variant" :html="rendered" class="mb-4" />

  <!-- @vue-expect-error prose is body1 or body2 -->
  <fr-prose variant="caption" />
  <!-- @vue-expect-error prose html is a string -->
  <fr-prose :html="1" />
</template>

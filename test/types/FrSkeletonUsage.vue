<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrSkeleton's own
  props on an imported FrSkeleton. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrSkeleton, type FrSkeletonVariant } from '../../src';

const variant: FrSkeletonVariant = 'list';
</script>

<template>
  <fr-skeleton variant="article" elevation="2" class="mx-auto" width="600" />
  <fr-skeleton :variant="variant" :rows="3" label="Loading approvals" />
  <fr-skeleton />

  <!-- @vue-expect-error a skeleton's variant is one of its shapes -->
  <fr-skeleton variant="card" />
  <!-- @vue-expect-error a skeleton's rows are a number -->
  <fr-skeleton rows="3" />
</template>

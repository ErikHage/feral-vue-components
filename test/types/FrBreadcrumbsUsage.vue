<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrBreadcrumbs'
  own props on an imported FrBreadcrumbs. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrBreadcrumbs, type FrBreadcrumbItem } from '../../src';

const crumbs: FrBreadcrumbItem[] = [
  { title: 'Home', href: '/' },
  { title: 'Plants', to: { name: 'plants' } },
  { title: 'Tomato', to: '/plants/tomato', disabled: true },
];
</script>

<template>
  <fr-breadcrumbs id="crumbs" :items="crumbs" />

  <!-- @vue-expect-error items is required -->
  <fr-breadcrumbs />
  <!-- @vue-expect-error an item needs a title -->
  <fr-breadcrumbs :items="[{ href: '/' }]" />
</template>

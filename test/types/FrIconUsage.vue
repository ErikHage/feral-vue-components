<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrIcon's own
  props on an imported FrIcon. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrIcon, type FrIconColor, type FrIconSize } from '../../src';

const color: FrIconColor = 'contrast';
const size: FrIconSize = 48;

function edit() {}
</script>

<template>
  <fr-icon icon="mdi-sprout" />
  <fr-icon icon="mdi-pencil" size="small" color="primary" start aria-label="Edit" @click="edit" />
  <fr-icon icon="mdi-alert" :color="color" :size="size" label="Overdue" end />
  <fr-icon icon="mdi-leaf" size="32" color="my-brand" />

  <!-- @vue-expect-error an icon needs its icon -->
  <fr-icon color="primary" />
  <!-- @vue-expect-error an icon's size is a named size or pixels -->
  <fr-icon icon="mdi-sprout" size="huge" />
  <!-- @vue-expect-error an icon's start spacing is a boolean -->
  <fr-icon icon="mdi-sprout" :start="'yes'" />
</template>

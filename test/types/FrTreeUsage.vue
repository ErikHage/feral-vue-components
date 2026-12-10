<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrTree's own
  props on an imported FrTree. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrTree, type FrTreeItem, type FrTreeValue } from '../../src';

const plots: FrTreeItem[] = [{ id: 1, title: 'North bed', children: [{ id: 11, title: 'Row 1' }] }];
const current = ref<FrTreeValue | null>(null);
</script>

<template>
  <fr-tree v-model="current" :items="plots" label="Plots" size="small" />
  <fr-tree :items="plots" item-label="name" item-value="key" item-children="rows" />

  <!-- @vue-expect-error size is 'small' or unset -->
  <fr-tree size="large" />
  <!-- @vue-expect-error the current item's value is a string or a number -->
  <fr-tree :model-value="{ id: 1 }" />
</template>

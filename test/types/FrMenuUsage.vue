<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrMenu's own
  props, events and slots on an imported FrMenu. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrBtn, FrCard, FrMenu, type FrMenuItem } from '../../src';

const open = ref(false);
const chosen = ref<string | number>();
const items: FrMenuItem[] = [
  { value: 'turn', label: 'Rotate', icon: 'mdi-rotate-right', detail: 'R' },
  { divider: true },
  { value: 2, label: 'Remove', disabled: true },
];
</script>

<template>
  <fr-menu v-model="open" location="right" keep-open open-on-hover>
    <template #activator="{ props, isActive }">
      <fr-btn v-bind="props" :label="isActive ? 'Close' : 'Actions'" />
    </template>
    <template #default="{ isActive }">
      <fr-card title="Done" @click="isActive.value = false" />
    </template>
  </fr-menu>
  <fr-menu
    :items="items"
    :selected="chosen"
    id-prefix="plot-"
    :width="240"
    :position="{ x: 10, y: 20 }"
    @select="(value) => (chosen = value)"
  />

  <!-- @vue-expect-error a menu opens at a point given as x and y -->
  <fr-menu :position="[10, 20]" />
</template>

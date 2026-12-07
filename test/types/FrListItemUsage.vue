<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrListItem's own
  props and slots on an imported FrListItem. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import { FrList, FrListItem } from '../../src';

function remove() {}
</script>

<template>
  <fr-list>
    <fr-list-item title="Basil" subtitle="Herb" icon="mdi-leaf" :detail="3" to="/plants" />
    <fr-list-item title="Docs" href="https://example.com" target="_blank" highlighted />
    <fr-list-item title="Done" dimmed padding="small" active disabled @click="remove">
      <template #prepend="{ isActive }">{{ isActive }}</template>
      <template #title="{ title }">{{ title }}</template>
      <template #subtitle="{ subtitle }">{{ subtitle }}</template>
      <template #default="{ isSelected }">{{ isSelected }}</template>
      <template #append="{ select }"><button @click="select(true)" /></template>
    </fr-list-item>
  </fr-list>

  <!-- @vue-expect-error a row's padding is none, small, medium or large -->
  <fr-list-item padding="huge" />
</template>

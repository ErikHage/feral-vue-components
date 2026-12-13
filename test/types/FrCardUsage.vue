<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrCard's own
  props and slots. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrCard } from '../../src';
</script>

<template>
  <fr-card
    title="Imported"
    subtitle="Sub"
    :heading-level="2"
    title-size="small"
    variant="tonal"
    padding="none"
    bordered
    raised
    color="success"
    selectable
    selected
    accent="red"
    fill
    :width="320"
    :sticky="64"
    @click="() => {}"
  >
    <template #title>Slot title</template>
    <template #title-end>Ripe</template>
    <template #header-end>Star</template>
    Body
    <template #actions>Save</template>
    <template #actions-start>Delete</template>
  </fr-card>
  <fr-card width="20rem" sticky />
  <fr-card title="Cherokee Purple" wrap-title />

  <!-- @vue-expect-error padding is none, small, medium or large -->
  <fr-card padding="huge" />
  <!-- @vue-expect-error a heading level is 2 to 6 -->
  <fr-card title="Harvest" :heading-level="1" />
  <!-- @vue-expect-error title-size is small or unset -->
  <fr-card title="Harvest" title-size="large" />
  <!-- @vue-expect-error wrap-title is a switch -->
  <fr-card title="Harvest" wrap-title="yes" />
  <!-- @vue-expect-error raised is a switch, not a depth -->
  <fr-card :raised="8" />
</template>

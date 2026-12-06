<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrIconBtn's own
  props, with `icon` and `label` required. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import { FrIconBtn } from '../../src';
</script>

<template>
  <fr-icon-btn
    icon="mdi-pencil"
    label="Edit Tomato"
    color="danger"
    size="large"
    disabled
    @click="() => {}"
  />

  <!-- @vue-expect-error label is required: it names the button for screen readers -->
  <fr-icon-btn icon="mdi-pencil" />
  <!-- @vue-expect-error icon is required -->
  <fr-icon-btn label="Edit" />
  <!-- @vue-expect-error an icon button's colour is one of FrBtn's -->
  <fr-icon-btn icon="mdi-pencil" label="Edit" color="grey" />
</template>

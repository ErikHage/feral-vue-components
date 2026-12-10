<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrAlert's own
  props and slots on an imported FrAlert. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrAlert, type FrAlertSize, type FrAlertType } from '../../src';

const shown = ref(true);
const type: FrAlertType = 'danger';
const size: FrAlertSize = 'small';
</script>

<template>
  <fr-alert
    v-model="shown"
    title="Imported"
    :color="type"
    :size="size"
    icon="mdi-sprout"
    :live="false"
    closable
    @close="shown = false"
  >
    <template #title>Slot title</template>
    Body
    <template #action>Retry</template>
  </fr-alert>

  <!-- @vue-expect-error danger, not Vuetify's error -->
  <fr-alert color="error" />
  <!-- @vue-expect-error danger, not Vuetify's error -->
  <fr-alert type="error" />
  <!-- @vue-expect-error size is 'small' or unset -->
  <fr-alert size="large" />
  <!-- @vue-expect-error v-model is a boolean -->
  <fr-alert model-value="shown" />
</template>

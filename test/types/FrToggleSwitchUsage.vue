<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrToggleSwitch's
  own props, v-model included, and its label slot on an imported FrToggleSwitch.
  GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrIcon, FrToggleSwitch, type FrToggleSwitchSize } from '../../src';

const enableEdit = ref(false);
const size: FrToggleSwitchSize = 'small';
</script>

<template>
  <fr-toggle-switch
    id="frost"
    v-model="enableEdit"
    label="Frost alerts"
    description="Sent at dusk"
    error="Turn it on"
    :size="size"
    invalid
    required
    disabled
    readonly
  />
  <fr-toggle-switch v-model="enableEdit">
    <template #label><fr-icon :icon="enableEdit ? 'mdi-lock-open' : 'mdi-lock'" /></template>
  </fr-toggle-switch>

  <!-- @vue-expect-error a toggle switch's v-model is a boolean -->
  <fr-toggle-switch :model-value="[1]" />
  <!-- @vue-expect-error a toggle switch is small or unset -->
  <fr-toggle-switch size="large" />
</template>

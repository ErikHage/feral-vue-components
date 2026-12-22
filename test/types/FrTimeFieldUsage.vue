<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrTimeField's
  own props on an imported FrTimeField. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrTimeField, type FrTimeFormat } from '../../src';

const weighed = ref<string | null>(null);
const format: FrTimeFormat = 'ampm';
</script>

<template>
  <fr-time-field
    v-model="weighed"
    label="Weighed at"
    hint="Before breakfast"
    min="06:00"
    max="10:00"
    :format="format"
    :step="15"
    clearable
    required
    size="small"
    label-position="inside"
  />

  <!-- @vue-expect-error the time is an HH:mm string or null -->
  <fr-time-field :model-value="new Date()" />
  <!-- @vue-expect-error format is '24hr' or 'ampm' -->
  <fr-time-field format="12hr" />
  <!-- @vue-expect-error step is a number of minutes -->
  <fr-time-field step="15" />
</template>

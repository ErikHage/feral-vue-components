<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrTextarea's own
  props on an imported FrTextarea. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrTextarea, type FrFieldRule } from '../../src';

const notes = ref('');
const short: FrFieldRule[] = [(value: string) => value.length < 500 || 'Too long'];
</script>

<template>
  <fr-textarea
    v-model="notes"
    label="Notes"
    description="Anything worth keeping"
    :rows="4"
    auto-grow
    required
    :rules="short"
    size="large"
    counter
  />

  <!-- @vue-expect-error rows is a number or a numeric string, not a boolean -->
  <fr-textarea :rows="true" />
  <!-- @vue-expect-error size is 'small', 'large' or unset -->
  <fr-textarea size="x-large" />
  <!-- @vue-expect-error its v-model is text -->
  <fr-textarea :model-value="3" />
</template>

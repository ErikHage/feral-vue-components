<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrDateField's
  own props on an imported FrDateField. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrDateField } from '../../src';

const sown = ref<string | null>(null);
</script>

<template>
  <fr-date-field
    v-model="sown"
    label="Sown"
    hint="The day the seeds went in"
    min="2026-01-01"
    max="2026-12-31"
    clearable
    required
    size="small"
    label-position="inside"
  />

  <!-- @vue-expect-error the day is a YYYY-MM-DD string or null -->
  <fr-date-field :model-value="new Date()" />
  <!-- @vue-expect-error size is 'small', 'large' or unset -->
  <fr-date-field size="x-large" />
</template>

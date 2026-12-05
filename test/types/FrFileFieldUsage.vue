<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrFileField's
  own props on an imported FrFileField. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrFileField, type FrFieldRule } from '../../src';

const one = ref<File | null>(null);
const files = ref<File[]>([]);
const small: FrFieldRule[] = [(file: File | null) => !file || file.size < 1_000_000 || 'Too big'];
</script>

<template>
  <fr-file-field
    id="seeds"
    v-model="one"
    label="Seed list"
    description="A CSV export"
    label-icon="mdi-file-delimited"
    label-icon-color="info"
    accept=".csv"
    placeholder="Choose a CSV"
    hint="One row per seed"
    :rules="small"
    required
    show-size
    width="320"
  />
  <fr-file-field v-model="files" label="Photos" accept="image/*" multiple size="large" />
  <fr-file-field :clearable="false" readonly disabled size="small" error="Too big" invalid />

  <!-- @vue-expect-error size is 'small', 'large' or unset -->
  <fr-file-field size="x-large" />
  <!-- @vue-expect-error accept is a string, such as ".csv" -->
  <fr-file-field :accept="['.csv']" />
  <!-- @vue-expect-error its v-model is the chosen File, not its name -->
  <fr-file-field model-value="seeds.csv" />
</template>

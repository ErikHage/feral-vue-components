<script setup lang="ts">
import { ref } from 'vue';
import type { FrFieldRule } from '../../src';

const one = ref<File | null>(null);
const several = ref<File[]>([]);
const small: FrFieldRule[] = [
  (value: File[]) => value.every((file) => file.size < 1_000_000) || 'At most 1 MB a file',
];
const insideOne = ref<File | null>(null);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrFileField</h2>
  <p class="text-medium-emphasis mb-6">
    Chooses files from your machine, with its label above it through <code>FrFieldGroup</code>.
    <code>v-model</code> is the chosen File or null, or an array with <code>multiple</code>. The
    field says "Choose a file" until one is chosen, and a long name ends in an ellipsis.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-file-field
        id="seeds"
        v-model="one"
        :label="`Seed list (v-model: ${one?.name ?? 'null'})`"
        description="A CSV export from the seed catalogue"
        label-icon="mdi-file-delimited"
        label-icon-color="info"
        accept=".csv,.txt"
        required
        show-size
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-file-field
        v-model="several"
        :label="`Photos (${several.length} chosen)`"
        accept="image/*"
        multiple
        hint="Each at most 1 MB"
        persistent-hint
        :rules="small"
        icon="mdi-camera"
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-file-field label="Plan" placeholder="Drop a PDF here" accept=".pdf" />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-file-field label="Rejected" error="That file is not a CSV" />
    </fr-col>
    <fr-col cols="12">
      <fr-inline align="end" wrap>
        <fr-file-field label="Small" size="small" width="200" />
        <fr-file-field label="Unset" width="200" />
        <fr-file-field label="Large" size="large" width="200" />
        <fr-file-field label="Disabled" disabled width="200" />
        <fr-text-field label="Beside a text field" width="200" />
      </fr-inline>
    </fr-col>
  </fr-row>
  <h3 class="text-title-medium mt-8 mb-2">Label inside</h3>
  <p class="text-medium-emphasis mb-4">
    <code>label-position="inside"</code> puts the label in the field: in place of the value while it
    is empty, and at the top edge once it holds one. The icon and required mark go with it; the
    description stays above. <code>FrFieldDefaultsProvider</code> or the plugin's
    <code>labelPosition</code> sets it for many fields.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-file-field id="inside-one" v-model="insideOne" label="Photo" label-position="inside" />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-file-field label="Seed packets" label-position="inside" multiple required />
    </fr-col>
  </fr-row>
</template>

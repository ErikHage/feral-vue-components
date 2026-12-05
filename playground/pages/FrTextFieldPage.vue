<script setup lang="ts">
import { ref } from 'vue';
import type { FrFieldRule } from '../../src';

const name = ref<string | null>('Tomato');
const password = ref('');
const shown = ref(false);
const price = ref('4.50');
const weight = ref(12);
const filter = ref('');
const short: FrFieldRule[] = [
  (value: string) => !value || value.length <= 8 || 'At most 8 letters',
];
</script>

<template>
  <h2 class="text-headline-small mb-4">FrTextField</h2>
  <p class="text-medium-emphasis mb-6">
    A one-line field with its label above it, through <code>FrFieldGroup</code>. Solo, rounded and
    compact; <code>size="large"</code> is comfortable, and <code>size="small"</code> makes the label
    small. <code>required</code> and <code>rules</code> validate it.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-text-field
        id="name"
        v-model="name"
        :label="`Name (v-model: ${name})`"
        description="As it appears on the seed packet"
        label-icon="mdi-sprout"
        label-icon-color="success"
        required
        :rules="short"
        clearable
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-text-field
        id="password"
        v-model="password"
        label="Password"
        :type="shown ? 'text' : 'password'"
        :end-icon="shown ? 'mdi-eye' : 'mdi-eye-off'"
        hint="Click the eye to show it"
        counter
        @end-icon-click="shown = !shown"
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-text-field v-model="price" label="Price" prefix="$" icon="mdi-cash" />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-text-field v-model.number="weight" label="Harvest" type="number" min="0" suffix="kg" />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-text-field v-model="filter" label="Filter" icon="mdi-magnify" placeholder="Plants...">
        <template #action>
          <fr-icon-btn icon="mdi-filter-variant" variant="tonal" label="More filters" />
        </template>
      </fr-text-field>
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-text-field label="Lot#" error="That lot is closed" />
    </fr-col>
    <fr-col cols="12">
      <fr-inline align="end" wrap>
        <fr-text-field label="Small" size="small" width="140" />
        <fr-text-field label="Unset" width="140" />
        <fr-text-field label="Large" size="large" width="140" />
        <fr-text-field label="Disabled" disabled model-value="Basil" width="140" />
      </fr-inline>
    </fr-col>
  </fr-row>
</template>

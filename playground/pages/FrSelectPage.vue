<script setup lang="ts">
import { ref } from 'vue';
import type { FrFieldRule } from '../../src';

const plants = [
  { plantId: 1, friendlyName: 'Tomato', family: 'Nightshade', sold: false },
  { plantId: 2, friendlyName: 'Basil', family: 'Mint', sold: true },
  { plantId: 3, friendlyName: 'Pepper', family: 'Nightshade', sold: false },
  { plantId: 4, friendlyName: 'Squash', family: 'Gourd', sold: false },
];
const plantId = ref<number | null>(null);
const slotted = ref<number | null>(3);
const several = ref<number[]>([1, 3]);
const scale = ref('1x');
const notSquash: FrFieldRule[] = [(value: number) => value !== 4 || 'Squash is out of season'];
const insidePlant = ref<number | null>(2);
const insideEmpty = ref<number | null>(null);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrSelect</h2>
  <p class="text-medium-emphasis mb-6">
    Picks from a menu of <code>options</code>, with its label above it through
    <code>FrFieldGroup</code>. Options are plain values, or objects read through
    <code>option-label</code> and <code>option-value</code>, each a key or a function.
    <code>option-description</code> and <code>option-disabled</code> do the same for the line under
    each label and for options that can't be chosen.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-select
        id="plant"
        v-model="plantId"
        :options="plants"
        option-label="friendlyName"
        option-value="plantId"
        option-description="family"
        option-disabled="sold"
        :label="`Plant (v-model: ${plantId})`"
        description="Basil is sold out"
        label-icon="mdi-sprout"
        label-icon-color="success"
        placeholder="Pick a plant"
        :rules="notSquash"
        required
        clearable
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-select
        v-model="slotted"
        :options="plants"
        :option-label="(plant) => `${plant.friendlyName} (${plant.family})`"
        option-value="plantId"
        label="Option and selection slots"
        hint="The slots get your own option"
        persistent-hint
      >
        <template #option="{ option }">
          <strong>{{ option.friendlyName }}</strong>
          <span class="text-medium-emphasis ms-2">{{ option.family }}</span>
        </template>
        <template #selection="{ option }">
          <span>{{ option.friendlyName }}</span>
        </template>
      </fr-select>
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-select
        v-model="several"
        :options="plants"
        option-label="friendlyName"
        option-value="plantId"
        label="Several, as removable chips"
        multiple
        chips
        removable-chips
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-select :options="[]" label="Nothing to pick" empty-text="No plants yet. Add one first." />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-select label="Sold out" :options="plants" error="Nothing left to plant" />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-select label="Loading" :options="[]" loading icon="mdi-leaf" />
    </fr-col>
    <fr-col cols="12">
      <fr-inline align="end" wrap>
        <fr-select
          v-model="scale"
          label="Small"
          :options="['1x', '2x', '4x']"
          size="small"
          width="140"
        />
        <fr-select v-model="scale" label="Unset" :options="['1x', '2x', '4x']" width="140" />
        <fr-select
          v-model="scale"
          label="Large"
          :options="['1x', '2x', '4x']"
          size="large"
          width="140"
        />
        <fr-select
          v-model="scale"
          label="Disabled"
          :options="['1x', '2x', '4x']"
          disabled
          width="140"
        />
        <fr-text-field label="Beside a text field" width="180" />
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
      <fr-select
        id="inside-plant"
        v-model="insidePlant"
        label="Plant"
        label-position="inside"
        :options="plants"
        option-label="friendlyName"
        option-value="plantId"
        clearable
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-select
        id="inside-empty"
        v-model="insideEmpty"
        label="Bed"
        label-position="inside"
        label-icon="mdi-sprout"
        :options="['North bed', 'South bed']"
        required
      />
    </fr-col>
  </fr-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { FrDateRange } from '../../src';

const inside = ref(true);
const name = ref('Genovese basil');
const notes = ref('');
const bed = ref('North bed');
const plant = ref<string | null>(null);
const color = ref('#4CAF50');
const range = ref<FrDateRange>([]);
const spacing = ref(12);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrFieldDefaultsProvider</h2>
  <p class="text-medium-emphasis mb-6">
    Gives the fields in its slot their defaults. <code>label-position="inside"</code> puts the label
    inside the fields with a box, floating to the top edge once the field holds a value; a field's
    own <code>label-position</code> wins. For the whole app, give the plugin
    <code>{ labelPosition: 'inside' }</code>. FrSlider, FrSegmentedControl, FrFileDropZone and
    FrFieldGroup keep their label above.
  </p>
  <fr-toggle-switch id="inside" v-model="inside" label="Labels inside" class="mb-4" />
  <fr-field-defaults-provider :label-position="inside ? 'inside' : 'above'">
    <fr-card title="Planting" class="mb-4">
      <fr-grid :max-columns="2">
        <fr-text-field id="name" v-model="name" label="Name" required clearable />
        <fr-text-field id="seed-source" label="Seed source" placeholder="Where it came from" />
        <fr-select
          id="bed"
          v-model="bed"
          label="Bed"
          label-icon="mdi-sprout"
          label-icon-color="success"
          :options="['North bed', 'South bed', 'Greenhouse']"
        />
        <fr-autocomplete
          id="plant"
          v-model="plant"
          label="Plant"
          description="Start typing a name"
          :options="['Basil', 'Tomato', 'Pepper', 'Lettuce']"
        />
        <fr-color-field id="color" v-model="color" label="Colour on the map" />
        <fr-file-field id="photo" label="Photo" />
        <fr-date-range-field id="season" v-model="range" label="Season" />
        <fr-text-field id="lot" label="Lot#" label-position="above" />
        <fr-textarea id="notes" v-model="notes" label="Notes" rows="2" auto-grow />
        <fr-slider id="spacing" v-model="spacing" label="Spacing (in)" :min="4" :max="36" />
      </fr-grid>
    </fr-card>
    <fr-card title="Small and large">
      <fr-inline>
        <fr-text-field id="small" model-value="Small" label="Small" size="small" />
        <fr-text-field id="default" model-value="Default" label="Default" />
        <fr-text-field id="large" model-value="Large" label="Large" size="large" />
      </fr-inline>
    </fr-card>
  </fr-field-defaults-provider>
</template>

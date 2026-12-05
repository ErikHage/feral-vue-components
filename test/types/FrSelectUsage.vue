<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrSelect's own
  props, with the option readers and slots typed by the options given. GlobalComponentsUsage.vue
  covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrSelect, type FrFieldRule } from '../../src';

const plants = [
  { plantId: 1, friendlyName: 'Tomato', family: 'Nightshade', sold: false },
  { plantId: 2, friendlyName: 'Basil', family: 'Mint', sold: true },
];
const plantId = ref<number | null>(null);
const several = ref<number[]>([]);
const notBasil: FrFieldRule[] = [(value: number) => value !== 2 || 'Sold out'];
</script>

<template>
  <fr-select
    id="plant"
    v-model="plantId"
    :options="plants"
    option-label="friendlyName"
    option-value="plantId"
    option-description="family"
    option-disabled="sold"
    label="Plant"
    description="From the seed list"
    label-icon="mdi-sprout"
    label-icon-color="success"
    placeholder="Pick one"
    hint="Only what is in stock"
    :rules="notBasil"
    required
    clearable
    width="320"
    class="plant-field"
    data-test="plant"
  >
    <template #option="{ option, index }">{{ index }}: {{ option.friendlyName }}</template>
    <template #selection="{ option }">{{ option.family }}</template>
  </fr-select>
  <fr-select
    v-model="several"
    :options="plants"
    :option-label="(plant) => `${plant.family}/${plant.friendlyName}`"
    :option-description="(plant) => plant.family"
    :option-disabled="(plant) => plant.sold"
    option-value="plantId"
    multiple
    chips
    removable-chips
    empty-text="No plants yet"
    size="large"
    return-object
  />
  <fr-select :options="['Weekly', 'Monthly']" size="small" />

  <!-- @vue-expect-error size is 'small', 'large' or unset -->
  <fr-select size="x-large" />
  <!-- @vue-expect-error the label icon colour is one of the tones -->
  <fr-select label-icon-color="red" />
  <!-- @vue-expect-error a label function gets the caller's option, which has no 'colour' -->
  <fr-select :options="plants" :option-label="(plant) => plant.colour" />
  <fr-select :options="plants">
    <template #option="{ option }">
      <!-- @vue-expect-error the option slot is typed by the options, which have no 'colour' -->
      {{ option.colour }}
    </template>
  </fr-select>
  <fr-select>
    <!-- @vue-expect-error FrSelect's slots are its own: VSelect's chip slot is not one -->
    <template #chip>Chip</template>
  </fr-select>
</template>

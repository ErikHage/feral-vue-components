<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrAutocomplete's
  own props and events, with the option readers, filter and slot typed by the options given.
  GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrAutocomplete } from '../../src';

const plants = [
  { plantId: 1, friendlyName: 'Tomato', family: 'Nightshade' },
  { plantId: 2, friendlyName: 'Basil', family: 'Mint' },
];
const plantId = ref<number | null>(null);
const typed = ref('');
</script>

<template>
  <fr-autocomplete
    id="plant"
    v-model="plantId"
    :options="plants"
    option-label="friendlyName"
    option-value="plantId"
    option-description="family"
    option-group="family"
    label="Plant"
    description="Typing searches the family too"
    placeholder="Type a plant"
    hint="From the seed list"
    persistent-hint
    empty-text="No such plant"
    required
    clearable
    has-more
    @search="(text) => (typed = text)"
    @load-more="() => undefined"
  >
    <template #option="{ option, index }">{{ index }}: {{ option.friendlyName }}</template>
  </fr-autocomplete>
  <fr-autocomplete
    :options="plants"
    :option-label="(plant) => plant.friendlyName"
    :filter="(text, plant) => plant.friendlyName.startsWith(text)"
    multiple
    chips
    removable-chips
    size="large"
  />
  <fr-autocomplete :options="['Tomato', 'Basil']" allow-custom size="small" />

  <!-- @vue-expect-error size is 'small', 'large' or unset -->
  <fr-autocomplete size="x-large" />
  <!-- @vue-expect-error a filter gets the caller's option, which has no 'colour' -->
  <fr-autocomplete :options="plants" :filter="(text, plant) => plant.colour === text" />
  <fr-autocomplete :options="plants">
    <template #option="{ option }">
      <!-- @vue-expect-error the option slot is typed by the options, which have no 'colour' -->
      {{ option.colour }}
    </template>
  </fr-autocomplete>
  <fr-autocomplete>
    <!-- @vue-expect-error FrAutocomplete's slots are its own: VAutocomplete's chip slot is not one -->
    <template #chip>Chip</template>
  </fr-autocomplete>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const tags = [
  'Tall',
  'Climbing',
  'Perennial',
  'Shade',
  'Edible',
  'Fragrant',
  'Pollinator',
  'Evergreen',
];
const stages = [
  { id: 1, name: 'Sown', color: 'info', icon: 'mdi-seed-outline' },
  { id: 2, name: 'Growing', color: 'success', icon: 'mdi-sprout' },
  { id: 3, name: 'Harvested', color: 'warning', icon: 'mdi-basket-outline' },
  { id: 4, name: 'Failed', color: 'danger', icon: 'mdi-close-circle-outline' },
];
const picked = ref<string[]>(['Climbing', 'Edible']);
const one = ref('Shade');
const stage = ref<number | undefined>(2);
const emphasized = ref('Tall');
</script>

<template>
  <h2 class="text-headline-small mb-4">FrChipGroup</h2>
  <p class="text-medium-emphasis mb-6">
    A row of small filter chips, one per option, built from <code>options</code> read through
    <code>option-label</code>, <code>option-value</code>, <code>option-color</code> and
    <code>option-icon</code> (each a key or a function). One is always picked unless
    <code>clearable</code>; <code>multiple</code> picks several, <code>wrap</code> wraps the row and
    <code>emphasize-selected</code> fills the picked chips.
  </p>
  <h3 class="text-body-large mb-2">multiple, wrap ({{ picked.join(', ') }})</h3>
  <fr-chip-group id="tags" v-model="picked" :options="tags" multiple wrap id-prefix="tag-" />
  <h3 class="text-body-large mt-6 mb-2">One, no wrap: a row that scrolls ({{ one }})</h3>
  <div style="max-width: 360px">
    <fr-chip-group v-model="one" :options="tags" aria-label="Plant habit" />
  </div>
  <h3 class="text-body-large mt-6 mb-2">
    Object options, colours and icons, clearable (v-model: {{ stage ?? 'none' }})
  </h3>
  <fr-chip-group
    v-model="stage"
    :options="stages"
    option-label="name"
    :option-value="(option) => option.id"
    option-color="color"
    option-icon="icon"
    id-prefix="stage-"
    clearable
  />
  <h3 class="text-body-large mt-6 mb-2">emphasize-selected, size large ({{ emphasized }})</h3>
  <fr-chip-group
    v-model="emphasized"
    :options="tags.slice(0, 4)"
    emphasize-selected
    size="large"
    id-prefix="big-"
  />
  <h3 class="text-body-large mt-6 mb-2">The option slot</h3>
  <fr-chip-group v-model="stage" :options="stages" :option-value="(option) => option.id">
    <template #option="{ option, index }">{{ index + 1 }}. {{ option.name }}</template>
  </fr-chip-group>
</template>

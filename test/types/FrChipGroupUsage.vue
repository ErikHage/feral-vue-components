<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrChipGroup's
  own props, with the option readers and the option slot typed by the options, on an imported
  FrChipGroup. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrChipGroup, type FrChipGroupSize } from '../../src';

interface Stage {
  id: number;
  name: string;
  hue: string;
}

const stages: Stage[] = [{ id: 1, name: 'Sown', hue: 'green' }];
const picked = ref<number[]>([]);
const size: FrChipGroupSize = 'x-small';
</script>

<template>
  <fr-chip-group
    v-model="picked"
    :options="stages"
    :option-label="(stage) => stage.name"
    :option-value="(stage) => stage.id"
    option-color="hue"
    :option-icon="(stage) => (stage.id === 1 ? 'mdi-sprout' : undefined)"
    id-prefix="stage-"
    :size="size"
    clearable
    multiple
    wrap
    emphasize-selected
  >
    <template #option="{ option, index }">{{ option.name }} {{ index }}</template>
  </fr-chip-group>
  <fr-chip-group :options="['Tall', 'Short']" />

  <!-- @vue-expect-error a chip group needs its options -->
  <fr-chip-group multiple />
  <!-- @vue-expect-error an option reader gets the caller's own option type -->
  <fr-chip-group :options="stages" :option-label="(stage) => stage.title" />
  <fr-chip-group :options="stages">
    <template #option="{ option }">
      <!-- @vue-expect-error the option slot's option is typed by the options -->
      {{ option.title }}
    </template>
  </fr-chip-group>
</template>

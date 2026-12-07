<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrSteps' props
  on an imported FrSteps, with its readers typed by the steps given. GlobalComponentsUsage.vue
  covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrSteps } from '../../src';

interface Stage {
  key: string;
  title: string;
  note?: string;
  locked: boolean;
}

const stages: Stage[] = [{ key: 'plot', title: 'Plot', locked: false }];
const current = ref('plot');
</script>

<template>
  <fr-steps v-model="current" :steps="['Order', 'Pack', 'Ship']" />
  <fr-steps
    v-model="current"
    :steps="stages"
    option-value="key"
    :option-label="(stage) => stage.title"
    :option-description="(stage) => stage.note"
    :option-disabled="(stage) => stage.locked"
    orientation="vertical"
    readonly
    id-prefix="stage-"
  />

  <!-- @vue-expect-error steps are laid out horizontally or vertically -->
  <fr-steps :steps="stages" orientation="diagonal" />
  <!-- @vue-expect-error a step reader is given a step, which has no name -->
  <fr-steps :steps="stages" :option-label="(stage) => stage.name" />
</template>

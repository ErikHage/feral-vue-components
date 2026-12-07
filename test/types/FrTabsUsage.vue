<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrTabs' own
  props, the VTabs layout props it passes on, and its option readers and slots typed by the
  options, on an imported FrTabs. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrTabs, type FrTabsSize } from '../../src';

interface Stage {
  key: string;
  title: string;
  locked: boolean;
}

const stages: Stage[] = [{ key: 'planning', title: 'To Start', locked: false }];
const tab = ref('planning');
const size: FrTabsSize = 'small';

function close(value: unknown) {
  return value;
}
</script>

<template>
  <fr-tabs
    v-model="tab"
    :options="stages"
    :option-label="(option) => option.title"
    option-value="key"
    :option-disabled="(option) => option.locked"
    :option-closable="(option) => !option.locked"
    close-label="Close"
    label="Stage"
    id-prefix="stage-"
    :size="size"
    fill
    align-tabs="center"
    grow
    @close="close"
  >
    <template #option="{ option, index }">{{ option.title }} {{ index }}</template>
    <template #default="{ tab: selected }">{{ selected }}</template>
  </fr-tabs>
  <fr-tabs :options="['Details', 'History']" fixed-tabs show-arrows center-active />

  <!-- @vue-expect-error tabs need their options -->
  <fr-tabs label="Stage" />
  <!-- @vue-expect-error a tabs option reader gets the caller's own option type -->
  <fr-tabs :options="stages" :option-label="(option) => option.name" />
  <fr-tabs :options="stages">
    <template #option="{ option }">
      <!-- @vue-expect-error the tabs option slot is typed by the options -->
      {{ option.name }}
    </template>
  </fr-tabs>
  <!-- @vue-expect-error tabs are small or unset -->
  <fr-tabs :options="stages" size="large" />
  <!-- @vue-expect-error not one of VTabs' alignments -->
  <fr-tabs :options="stages" align-tabs="middle" />
</template>

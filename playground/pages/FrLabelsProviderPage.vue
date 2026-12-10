<script setup lang="ts">
import { computed, ref } from 'vue';
import type { FrLabelsOverride } from '../../src';

const german = ref(true);

const GERMAN: FrLabelsOverride = {
  loading: 'Wird geladen',
  chip: { remove: (label) => `${label} entfernen` },
  fileDropZone: { prompt: 'Dateien hier ablegen oder klicken' },
  steps: { done: 'erledigt', toCome: 'noch nicht begonnen' },
  table: {
    first: 'Erste',
    previous: 'Zurück',
    next: 'Weiter',
    last: 'Letzte',
    pageSize: 'Zeilen pro Seite',
  },
};

const labels = computed(() => (german.value ? GERMAN : {}));
const step = ref('Wachsen');
const pageSize = ref(10);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrLabelsProvider</h2>
  <p class="text-medium-emphasis mb-6">
    Gives the components in its slot their built-in text, such as for another language.
    <code>labels</code> holds only the ones to change, in groups; text that takes a value is a
    function. A component's own prop, such as <code>pager-labels</code>, still wins.
  </p>
  <fr-toggle-switch id="german" v-model="german" label="German labels" class="mb-4" />
  <fr-labels-provider :labels="labels">
    <fr-stack>
      <fr-steps id="steps" v-model="step" :steps="['Säen', 'Wachsen', 'Ernten']" />
      <fr-inline>
        <fr-spinner id="spinner" />
        <fr-chip id="chip" label="Basilikum" removable />
      </fr-inline>
      <fr-file-drop-zone id="drop" label="Fotos" />
      <fr-table
        id="paged"
        :items="[]"
        label="Pflanzungen"
        paged
        pager-id="labels"
        has-next
        :page-size="pageSize"
        :page-sizes="[5, 10, 25]"
        @update:page-size="(size: number | 'all') => (pageSize = Number(size))"
      />
    </fr-stack>
  </fr-labels-provider>
</template>

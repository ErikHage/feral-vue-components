<script setup lang="ts">
import { ref } from 'vue';
import type { FrMenuItem, FrMenuPosition } from '../../src';

const lastAction = ref<string | number>('none');
const open = ref(false);
const hovered = ref(false);

const sortOptions: FrMenuItem[] = [
  { value: 'name', label: 'Name', icon: 'mdi-sort-alphabetical-ascending' },
  { value: 'planted', label: 'Date planted', icon: 'mdi-calendar' },
  { divider: true },
  { value: 'yield', label: 'Yield', icon: 'mdi-scale', detail: 'kg' },
  { value: 'cost', label: 'Cost', icon: 'mdi-cash', disabled: true },
];
const sortBy = ref<string | number>('name');

const plotMenu = ref(false);
const plotAt = ref<FrMenuPosition>();
const plotActions: FrMenuItem[] = [
  { value: 'turn', label: 'Rotate' },
  { value: 'remove', label: 'Remove' },
];

function openPlotMenu(event: MouseEvent) {
  plotAt.value = { x: event.clientX, y: event.clientY };
  plotMenu.value = true;
}
</script>

<template>
  <h2 class="text-headline-small mb-4">FrMenu</h2>
  <p class="text-medium-emphasis mb-6">
    Opens from its <code>activator</code> slot, or at a <code>position</code>. It lists
    <code>items</code> and emits <code>select</code>, or shows its default slot.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        items, selected, id-prefix (sorted by: <span id="sort-by">{{ sortBy }}</span>)
      </h3>
      <fr-menu
        id="sort"
        :items="sortOptions"
        :selected="sortBy"
        id-prefix="sort-"
        :width="220"
        @select="(value) => (sortBy = value)"
      >
        <template #activator="{ props }">
          <fr-btn v-bind="props" icon="mdi-sort" label="Sort" variant="tonal" />
        </template>
      </fr-menu>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        position: right-click the plot (last action: <span id="last-action">{{ lastAction }}</span>)
      </h3>
      <fr-surface
        id="plot"
        class="d-flex align-center justify-center bg-surface-variant"
        height="120"
        @contextmenu.prevent="openPlotMenu"
      >
        North bed
      </fr-surface>
      <fr-menu
        v-model="plotMenu"
        :position="plotAt"
        :items="plotActions"
        id-prefix="plot-"
        @select="(value) => (lastAction = value)"
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        v-model, keep-open, closes from inside (open: <span id="open">{{ open }}</span>)
      </h3>
      <fr-menu v-model="open" keep-open location="right">
        <template #activator="{ props, isActive }">
          <fr-btn v-bind="props" :label="isActive ? 'Hide filters' : 'Filters'" />
        </template>
        <template #default="{ isActive }">
          <fr-card id="filters" title="Filters" raised :width="280">
            <fr-checkbox label="Only this year" />
            <template #actions>
              <fr-btn label="Done" @click="isActive.value = false" />
            </template>
          </fr-card>
        </template>
      </fr-menu>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        open-on-hover, top (open: <span id="hovered">{{ hovered }}</span>)
      </h3>
      <fr-menu v-model="hovered" open-on-hover location="top">
        <template #activator="{ props }">
          <fr-chip v-bind="props" label="Hover me" />
        </template>
        <fr-card raised padding="small">Planted 3 May, 2 beds</fr-card>
      </fr-menu>
    </fr-col>
  </fr-row>
</template>

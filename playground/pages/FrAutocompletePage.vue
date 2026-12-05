<script setup lang="ts">
import { computed, ref } from 'vue';

const plants = [
  { plantId: 1, friendlyName: 'Tomato', family: 'Nightshade' },
  { plantId: 2, friendlyName: 'Basil', family: 'Mint' },
  { plantId: 3, friendlyName: 'Pepper', family: 'Nightshade' },
  { plantId: 4, friendlyName: 'Squash', family: 'Gourd' },
  { plantId: 5, friendlyName: 'Mint', family: 'Mint' },
  { plantId: 6, friendlyName: 'Garlic', family: undefined },
];
const plantId = ref<number | null>(null);
const grouped = ref<number | null>(null);
const several = ref<number[]>([1, 2]);
const custom = ref<string | null>(null);
const startsWith = ref<number | null>(null);

// Options fetched as the viewer scrolls: 20 at a time, up to 100
const loaded = ref(20);
const many = computed(() =>
  Array.from({ length: loaded.value }, (_, index) => ({
    id: index + 1,
    name: `Seed lot ${index + 1}`,
  })),
);
const lot = ref<number | null>(null);
const searched = ref('');
function loadMore() {
  setTimeout(() => (loaded.value = Math.min(loaded.value + 20, 100)), 400);
}
</script>

<template>
  <h2 class="text-headline-small mb-4">FrAutocomplete</h2>
  <p class="text-medium-emphasis mb-6">
    Narrows its <code>options</code> as you type, with its label above it through
    <code>FrFieldGroup</code>. It reads options as FrSelect does, and adds
    <code>option-group</code>, <code>filter</code>, <code>allow-custom</code>, and
    <code>has-more</code> with <code>load-more</code>.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-autocomplete
        id="plant"
        v-model="plantId"
        :options="plants"
        option-label="friendlyName"
        option-value="plantId"
        option-description="family"
        :label="`Plant (v-model: ${plantId})`"
        description="Typing searches the family too"
        placeholder="Type a plant or family"
        required
        clearable
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-autocomplete
        v-model="grouped"
        :options="plants"
        option-label="friendlyName"
        option-value="plantId"
        option-group="family"
        label="Grouped by family"
        hint="A family shows while one of its plants matches"
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-autocomplete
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
      <fr-autocomplete
        v-model="custom"
        :options="['Tomato', 'Basil', 'Pepper']"
        :label="`Allow custom (v-model: ${custom})`"
        hint="Type a plant that is not listed and press Enter"
        allow-custom
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-autocomplete
        v-model="startsWith"
        :options="plants"
        :option-label="(plant) => plant.friendlyName"
        option-value="plantId"
        :filter="(text, plant) => plant.friendlyName.toLowerCase().startsWith(text.toLowerCase())"
        label="Own filter: starts with"
        empty-text="No plant starts with that"
      >
        <template #option="{ option }">
          <strong>{{ option.friendlyName }}</strong>
          <span class="text-medium-emphasis ms-2">{{ option.family ?? 'No family' }}</span>
        </template>
      </fr-autocomplete>
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-autocomplete
        v-model="lot"
        :options="many"
        option-label="name"
        option-value="id"
        :label="`Loads more (${many.length} loaded, searched: '${searched}')`"
        :has-more="many.length < 100"
        @load-more="loadMore"
        @search="(text) => (searched = text)"
      />
    </fr-col>
    <fr-col cols="12">
      <fr-inline align="end" wrap>
        <fr-autocomplete label="Small" :options="['Tomato', 'Basil']" size="small" width="160" />
        <fr-autocomplete label="Unset" :options="['Tomato', 'Basil']" width="160" />
        <fr-autocomplete label="Large" :options="['Tomato', 'Basil']" size="large" width="160" />
        <fr-autocomplete label="Error" :options="['Tomato']" error="Not in stock" width="160" />
        <fr-select label="Beside a select" :options="['Tomato', 'Basil']" width="160" />
      </fr-inline>
    </fr-col>
  </fr-row>
</template>

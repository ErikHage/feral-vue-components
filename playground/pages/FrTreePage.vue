<script setup lang="ts">
import { ref } from 'vue';
import type { FrTreeItem, FrTreeValue } from '../../src';

const plots: FrTreeItem[] = [
  {
    id: 1,
    title: 'North bed',
    children: [
      { id: 11, title: 'Row 1', children: [{ id: 111, title: 'Tomatoes' }] },
      { id: 12, title: 'Row 2' },
    ],
  },
  { id: 2, title: 'Greenhouse', children: [{ id: 21, title: 'Bench' }] },
  { id: 3, title: 'Herb spiral' },
];
const articles: FrTreeItem[] = [
  {
    slug: 'start',
    name: 'Getting started',
    pages: [
      { slug: 'install', name: 'Install' },
      { slug: 'first-bed', name: 'Your first bed' },
    ],
  },
  { slug: 'pests', name: 'Pests' },
];
const plot = ref<FrTreeValue | null>(111);
const article = ref<FrTreeValue | null>(null);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrTree</h2>
  <p class="text-medium-emphasis mb-6">
    Items nested under one another. Picking one makes it the current item (v-model); picking it
    again keeps it. The arrow opens a branch. A current item set from outside has its branches
    opened.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        Plots, starting on Tomatoes (current: <span id="plot">{{ plot ?? 'none' }}</span>)
      </h3>
      <fr-tree id="plots" v-model="plot" :items="plots" label="Plots" />
      <fr-inline class="mt-2">
        <fr-btn id="pick-bench" label="Pick Bench" @click="plot = 21" />
        <fr-btn id="pick-none" label="Pick none" @click="plot = null" />
      </fr-inline>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        size="small", own keys (current: <span id="article">{{ article ?? 'none' }}</span>)
      </h3>
      <fr-tree
        id="articles"
        v-model="article"
        :items="articles"
        item-label="name"
        item-value="slug"
        item-children="pages"
        label="Knowledge base"
        size="small"
      />
    </fr-col>
  </fr-row>
</template>

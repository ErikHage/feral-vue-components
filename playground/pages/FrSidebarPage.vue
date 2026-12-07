<script setup lang="ts">
const plants = Array.from({ length: 24 }, (_, index) => `Plant ${index + 1}`);
const examples = Array.from({ length: 16 }, (_, index) => `Example ${index + 1}`);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrSidebar</h2>
  <p class="text-medium-emphasis mb-6">
    Custom: a narrow aside beside main content that takes the rest of the row, 12px apart. Once the
    main content would be narrower than half the row, the aside moves above it (below it with
    <code>side="end"</code>). Narrow the window to see it wrap.
  </p>

  <h3 class="text-body-large mb-2">aside-label Filters, sticky 72: the aside stays in view</h3>
  <fr-sidebar id="sticky" aside-label="Filters" :sticky="72" class="mb-6">
    <template #aside>
      <fr-card id="filters" title="Filters" padding="small">
        <fr-stack gap="small">
          <fr-checkbox label="Herbs" />
          <fr-checkbox label="Vegetables" />
          <fr-checkbox label="Fruit" />
        </fr-stack>
      </fr-card>
    </template>
    <fr-card id="plants" title="Plants">
      <div v-for="plant in plants" :key="plant" class="py-1">{{ plant }}</div>
    </fr-card>
  </fr-sidebar>

  <h3 class="text-body-large mb-2">fill both, side end, aside-width 20rem</h3>
  <fr-sidebar id="both" fill="both" side="end" aside-width="20rem" class="mb-6">
    <template #aside>
      <fr-card id="both-aside" title="Summary">Three beds, eight crops.</fr-card>
    </template>
    <fr-card id="both-main" title="Beds">
      <div v-for="plant in plants.slice(0, 6)" :key="plant" class="py-1">{{ plant }}</div>
    </fr-card>
  </fr-sidebar>

  <h3 class="text-body-large mb-2">fill main: the main card grows to the aside's height</h3>
  <fr-sidebar id="main" fill="main" class="mb-6">
    <template #aside>
      <fr-card id="main-aside" title="Servers">
        <div v-for="plant in plants.slice(0, 8)" :key="plant" class="py-1">{{ plant }}</div>
      </fr-card>
    </template>
    <fr-card id="main-main" title="About">A short intro.</fr-card>
  </fr-sidebar>

  <h3 class="text-body-large mb-2">fill aside: the examples are as tall as the main card</h3>
  <fr-sidebar id="aside" fill="aside" :aside-width="280">
    <template #aside>
      <fr-card id="aside-aside" title="Examples" fill>
        <div v-for="example in examples" :key="example" class="py-1">{{ example }}</div>
      </fr-card>
    </template>
    <fr-card id="aside-main" title="What they illustrate">
      <div v-for="plant in plants.slice(0, 6)" :key="plant" class="py-1">{{ plant }}</div>
    </fr-card>
  </fr-sidebar>
</template>

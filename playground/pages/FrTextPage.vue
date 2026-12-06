<script setup lang="ts">
import { ref } from 'vue';
import { TYPE_SCALE } from '../../src/utils/type-scale';

const variants = Object.keys(TYPE_SCALE) as (keyof typeof TYPE_SCALE)[];
const clicks = ref(0);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrText</h2>
  <p class="text-medium-emphasis mb-6">
    Custom: text in a step of the type scale, styled by props over Vuetify's classes.
  </p>

  <h3 class="text-body-large mb-2">The type scale</h3>
  <fr-stack id="scale" gap="small" class="mb-6">
    <fr-inline v-for="variant in variants" :key="variant" align="baseline">
      <fr-text variant="caption" muted monospace style="width: 80px">{{ variant }}</fr-text>
      <fr-text :id="`variant-${variant}`" :variant="variant">The north bed</fr-text>
    </fr-inline>
  </fr-stack>

  <h3 class="text-body-large mb-2">Weight, colour and emphasis</h3>
  <fr-stack id="styled" gap="small" class="mb-6">
    <fr-text id="h1-bold" variant="h3" weight="bold">h3, weight bold</fr-text>
    <fr-text id="danger" color="danger">color danger</fr-text>
    <fr-text id="muted">
      <fr-text as="span" muted>muted</fr-text>, then
      <fr-text as="span" muted color="success">muted with color success</fr-text>
    </fr-text>
    <fr-text id="decorated" italic strike uppercase>italic, strike, uppercase</fr-text>
    <fr-text id="mono" monospace tabular>monospace, tabular: 1,111.11 / 8,888.88</fr-text>
  </fr-stack>

  <h3 class="text-body-large mb-2">Truncating and clamping in 240px</h3>
  <fr-stack id="limited" gap="small" class="mb-6" style="width: 240px">
    <fr-text id="truncate-end" truncate>
      src/components/FrText/FrText.vue, truncated at the end
    </fr-text>
    <fr-text id="truncate-start" truncate="start" align="end">
      /home/garden/plots/north-bed/notes.md
    </fr-text>
    <fr-text id="caption-truncated" variant="caption" truncate>
      A caption, a span, truncated as a box
    </fr-text>
    <fr-text id="clamped" :lines="2">
      Tomatoes, basil and beans, sown in April and May, then courgettes and chard once the frost has
      passed, and garlic in October.
    </fr-text>
  </fr-stack>

  <h3 class="text-body-large mb-2">Links</h3>
  <fr-inline id="links">
    <fr-text id="pressable" as="span" link color="primary" @click="clicks++">
      A span link (clicked {{ clicks }})
    </fr-text>
    <fr-text id="anchor" as="a" href="#/fr-text">An a link</fr-text>
  </fr-inline>
  <fr-text id="routed" class="mt-3">
    In a sentence, a
    <fr-text id="route-link" as="span" to="/fr-image">route link to FrImage</fr-text>
    navigates without reloading the page.
  </fr-text>
</template>

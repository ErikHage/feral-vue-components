<script setup lang="ts">
import { ref } from 'vue';

const CROPS = ['Tomato', 'Basil', 'Squash', 'Leek'];
const HUES = [
  'red',
  'orange',
  'amber',
  'green',
  'teal',
  'cyan',
  'blue',
  'indigo',
  'purple',
  'deep-purple',
  'pink',
  'grey',
  'blue-grey',
] as const;
const crops = ref([...CROPS]);
const clicks = ref(0);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrChip</h2>
  <p class="text-medium-emphasis mb-6">
    A small, tinted label with its own props: <code>label</code> (or the default slot),
    <code>color</code> (a tone or a hue), <code>variant</code> (tonal, filled or text),
    <code>size</code> (tag, x-small, small or large), <code>square</code>, <code>icon</code>,
    <code>href</code>, <code>removable</code> and <code>disabled</code>. Its look is fixed.
  </p>
  <h3 class="text-body-large mb-2">Colours: tones</h3>
  <div class="d-flex flex-wrap align-center ga-3 mb-6">
    <fr-chip id="chip-default" label="Default" />
    <fr-chip
      v-for="tone in ['primary', 'success', 'info', 'warning', 'danger', 'neutral']"
      :id="`chip-${tone}`"
      :key="tone"
      :color="tone"
      :label="tone"
    />
  </div>
  <h3 class="text-body-large mb-2">
    Hues: tonal, text and filled. Tonal and text are blended with the theme's text colour
  </h3>
  <div
    v-for="variant in ['tonal', 'text', 'filled'] as const"
    :key="variant"
    class="d-flex flex-wrap align-center ga-2"
    :class="variant === 'filled' ? 'mb-6' : 'mb-3'"
  >
    <fr-chip
      v-for="hue in HUES"
      :id="`chip-${variant}-${hue}`"
      :key="hue"
      :color="hue"
      :variant="variant"
      size="tag"
      :label="hue"
    />
  </div>
  <h3 class="text-body-large mb-2">Variants and sizes</h3>
  <div class="d-flex flex-wrap align-center ga-3 mb-6">
    <fr-chip color="primary" label="Tonal" />
    <fr-chip id="chip-filled" color="primary" variant="filled" label="Filled" />
    <fr-chip color="primary" variant="text" label="Text" />
    <fr-chip id="chip-tag" color="info" size="tag" label="GET" />
    <fr-chip color="info" size="x-small" label="x-small" />
    <fr-chip color="info" size="small" label="small" />
    <fr-chip color="info" label="standard" />
    <fr-chip color="info" size="large" label="large" />
  </div>
  <h3 class="text-body-large mb-2">Square, icon, link, slot, disabled</h3>
  <div class="d-flex flex-wrap align-center ga-3 mb-6">
    <fr-chip square color="primary" label="Square" />
    <fr-chip color="success" icon="mdi-sprout" label="Sown" />
    <fr-chip
      id="chip-link"
      href="https://vuetifyjs.com"
      target="_blank"
      icon="mdi-open-in-new"
      label="Vuetify"
    />
    <fr-chip color="primary">Default slot: <strong class="ml-1">bold</strong></fr-chip>
    <fr-chip
      id="chip-clicked"
      color="warning"
      :label="`Clicked ${clicks} times`"
      @click="clicks++"
    />
    <fr-chip disabled label="Disabled" />
  </div>
  <h3 class="text-body-large mb-2">Removable (focus moves to the next chip)</h3>
  <div class="d-flex flex-wrap align-center ga-3">
    <fr-chip
      v-for="crop in crops"
      :id="`crop-${crop}`"
      :key="crop"
      :label="crop"
      removable
      @remove="crops = crops.filter((other) => other !== crop)"
    />
    <fr-btn v-if="!crops.length" size="small" label="Bring them back" @click="crops = [...CROPS]" />
  </div>
</template>

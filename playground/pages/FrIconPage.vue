<script setup lang="ts">
import { ref } from 'vue';

const clicks = ref(0);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrIcon</h2>
  <p class="text-medium-emphasis mb-6">
    An icon named by <code>icon</code>, the size and colour of the text around it unless
    <code>size</code> and <code>color</code> say otherwise. <code>label</code> names it for
    assistive tech; without one it is decoration.
  </p>
  <h3 class="text-body-large mb-2">Named by icon, and by a Vuetify alias</h3>
  <div class="d-flex align-center ga-4 mb-6">
    <fr-icon id="plain" icon="mdi-sprout" />
    <fr-icon icon="mdi-watering-can" />
    <fr-icon icon="$close" />
  </div>
  <h3 class="text-body-large mb-2">Sizes</h3>
  <div class="d-flex align-center ga-4 mb-6">
    <fr-icon icon="mdi-leaf" size="x-small" />
    <fr-icon icon="mdi-leaf" size="small" />
    <fr-icon icon="mdi-leaf" />
    <fr-icon icon="mdi-leaf" size="large" />
    <fr-icon icon="mdi-leaf" size="x-large" />
    <fr-icon id="pixels" icon="mdi-leaf" :size="48" />
  </div>
  <h3 class="text-body-large mb-2">Colours: tones, a hue, and contrast on a coloured surface</h3>
  <div class="d-flex align-center ga-4 mb-6">
    <fr-icon icon="mdi-leaf" color="primary" />
    <fr-icon icon="mdi-leaf" color="success" />
    <fr-icon icon="mdi-leaf" color="warning" />
    <fr-icon id="danger" icon="mdi-leaf" color="danger" />
    <fr-icon icon="mdi-leaf" color="neutral" />
    <fr-icon icon="mdi-leaf" color="teal" />
    <span class="bg-primary rounded-lg pa-2"><fr-icon icon="mdi-leaf" color="contrast" /></span>
  </div>
  <h3 class="text-body-large mb-2">start, beside text</h3>
  <p class="mb-6"><fr-icon icon="mdi-calendar" start />Planted 3 May</p>
  <h3 class="text-body-large mb-2">label: an icon that tells something</h3>
  <p class="mb-6">
    Tomatoes <fr-icon id="labelled" icon="mdi-alert" color="warning" label="Overdue" end />
  </p>
  <h3 class="text-body-large mb-2">
    Clickable (clicked <span id="clicks">{{ clicks }}</span> times); use FrIconBtn instead
  </h3>
  <div class="d-flex align-center ga-4">
    <fr-icon icon="mdi-pencil" size="small" aria-label="Edit" @click="clicks++" />
  </div>
</template>

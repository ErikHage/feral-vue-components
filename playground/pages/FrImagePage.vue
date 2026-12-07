<script setup lang="ts">
import { ref } from 'vue';

// A drawn logo, so the page needs no image files or network
const logo =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200">' +
      '<rect width="400" height="200" fill="#2e7d32"/>' +
      '<circle cx="200" cy="100" r="70" fill="#a5d6a7"/>' +
      '<path d="M200 150 C200 110 170 90 150 80 C175 80 195 95 200 115 C205 85 230 65 260 65 ' +
      'C235 80 205 105 200 150Z" fill="#1b5e20"/></svg>',
  );

const clicks = ref(0);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrImage</h2>
  <p class="text-medium-emphasis mb-6">
    A picture shown whole, filling the width it is given up to <code>width</code>, and shrinking in
    a narrower space. Centre it with <code>class="mx-auto"</code>, as the apps do.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">A logo, as the apps use it: width 250, mx-auto</h3>
      <fr-image id="logo" :src="logo" alt="Logo" width="250" class="mx-auto" />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">width 500 in a 200px box: it shrinks to fit</h3>
      <div id="narrow" class="border" style="width: 200px">
        <fr-image id="shrunk" :src="logo" alt="Logo" width="500" />
      </div>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">No width: fills its column</h3>
      <fr-image id="full" :src="logo" alt="Logo" />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        Clickable (clicked <span id="clicks">{{ clicks }}</span> times)
      </h3>
      <fr-image :src="logo" alt="Logo" width="150" @click="clicks++" />
    </fr-col>
  </fr-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const share = ref(30);
const lines = Array.from({ length: 30 }, (_, index) => `Reading ${index + 1}`);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrSplitter</h2>
  <p class="text-medium-emphasis mb-6">
    Custom: two panes with a handle between them, dragged or moved with the arrow keys (Home and End
    for the limits). <code>v-model</code> is the first pane's share, in percent, kept between
    <code>min</code> and <code>max</code>.
  </p>

  <h3 class="text-body-large mb-2">
    Row, v-model (share: <span id="share">{{ Math.round(share) }}</span>), height 300
    <fr-btn id="reset" size="small" variant="text" label="Reset" @click="share = 30" />
  </h3>
  <fr-splitter id="row" v-model="share" label="Instruments" :height="300" class="mb-6">
    <template #first>
      <fr-card id="instruments" title="Instruments" fill>
        <div v-for="line in lines" :key="line" class="py-1">{{ line }}</div>
      </fr-card>
    </template>
    <template #second>
      <fr-card id="chart" title="Chart">A chart, sized by the splitter.</fr-card>
    </template>
  </fr-splitter>

  <h3 class="text-body-large mb-2">Column, min 25, max 75, height 360, no v-model</h3>
  <fr-splitter id="column" direction="column" label="Log" :min="25" :max="75" :height="360">
    <template #first><fr-card id="editor" title="Editor" /></template>
    <template #second>
      <fr-card id="log" title="Log" fill>
        <div v-for="line in lines" :key="line" class="py-1">{{ line }}</div>
      </fr-card>
    </template>
  </fr-splitter>
</template>

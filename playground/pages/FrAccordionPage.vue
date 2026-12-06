<script setup lang="ts">
import { ref } from 'vue';

const open = ref<string[]>(['seeds']);
const one = ref<string | null>('harvest');
</script>

<template>
  <h2 class="text-headline-small mb-4">FrAccordion</h2>
  <p class="text-medium-emphasis mb-6">
    <code>FrAccordionPanel</code>s that each open to show their content, in <code>FrCard</code>'s
    look. Opening one closes the others, unless <code>multiple</code>. Its own props are
    <code>v-model</code>, <code>multiple</code> and <code>density="compact"</code>.
  </p>
  <v-row>
    <v-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Without v-model</h3>
      <fr-accordion id="plain">
        <fr-accordion-panel title="Seeds" text="Sow in March." />
        <fr-accordion-panel title="Harvest" text="Pick in August." />
        <fr-accordion-panel title="Compost" text="Turn it monthly." />
      </fr-accordion>
    </v-col>
    <v-col cols="12" md="6">
      <h3 class="text-body-large mb-2">v-model ({{ one ?? 'null' }})</h3>
      <fr-accordion id="single" v-model="one">
        <fr-accordion-panel value="seeds" title="Seeds" text="Sow in March." />
        <fr-accordion-panel value="harvest" title="Harvest" text="Pick in August." />
        <fr-accordion-panel value="compost" title="Compost" text="Turn it monthly." />
      </fr-accordion>
      <fr-btn id="close-all" class="mt-2" size="small" label="Close all" @click="one = null" />
    </v-col>
    <v-col cols="12" md="6">
      <h3 class="text-body-large mb-2">multiple ({{ open.join(', ') || 'none' }})</h3>
      <fr-accordion id="multiple" v-model="open" multiple>
        <fr-accordion-panel value="seeds" title="Seeds" text="Sow in March." />
        <fr-accordion-panel value="harvest" title="Harvest" text="Pick in August." />
        <fr-accordion-panel value="compost" title="Compost" text="Turn it monthly." />
      </fr-accordion>
    </v-col>
    <v-col cols="12" md="6">
      <h3 class="text-body-large mb-2">density="compact"</h3>
      <fr-accordion id="compact" density="compact">
        <fr-accordion-panel title="Seeds" text="Sow in March." />
        <fr-accordion-panel title="Harvest" text="Pick in August." />
        <fr-accordion-panel title="Compost" text="Turn it monthly." />
        <fr-accordion-panel title="Mulch" text="Spread it in May." />
      </fr-accordion>
    </v-col>
  </v-row>
</template>

<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get
  FrAccordionPanel's own props and slots on an imported FrAccordionPanel.
  GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrAccordion, FrAccordionPanel } from '../../src';
</script>

<template>
  <fr-accordion>
    <fr-accordion-panel id="seeds" title="Imported" text="Body" :value="1" :disabled="false">
      <template #title="{ expanded }">{{ expanded ? 'Open' : 'Closed' }}</template>
      Body
    </fr-accordion-panel>

    <!-- @vue-expect-error title is a string -->
    <fr-accordion-panel :title="42" />
    <fr-accordion-panel>
      <!-- @vue-expect-error the title slot gets only expanded -->
      <template #title="{ expandIcon }">{{ expandIcon }}</template>
    </fr-accordion-panel>
  </fr-accordion>
</template>

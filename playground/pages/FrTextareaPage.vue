<script setup lang="ts">
import { ref } from 'vue';

const notes = ref('Sowed two rows.\nWatered in.');
const journal = ref('');
</script>

<template>
  <h2 class="text-headline-small mb-4">FrTextarea</h2>
  <p class="text-medium-emphasis mb-6">
    A field of several lines with its label above it, in <code>FrTextField</code>'s look. Three rows
    tall unless <code>rows</code> says otherwise; <code>auto-grow</code> grows it with the text.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-textarea
        id="notes"
        v-model="notes"
        label="Comment"
        description="Shown to everyone on the plot"
        :rows="4"
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-textarea
        id="journal"
        v-model="journal"
        label="Journal entry"
        label-icon="mdi-notebook-outline"
        :rows="2"
        auto-grow
        required
        counter
        hint="It grows as you write"
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-textarea label="Large" size="large" />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-textarea label="Small" size="small" error="That note is too long" />
    </fr-col>
  </fr-row>
</template>

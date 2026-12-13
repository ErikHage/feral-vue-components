<script setup lang="ts">
import { ref } from 'vue';

const sown = ref<string | null>('2026-03-14');
const harvest = ref<string | null>(null);
const insideSown = ref<string | null>('2026-04-02');
const insideEmpty = ref<string | null>(null);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrDateField</h2>
  <p class="text-medium-emphasis mb-6">
    A field showing one day, picked from a calendar that opens under it. A click on a day picks it
    and closes the calendar. v-model is a YYYY-MM-DD day, or <code>null</code>. Days before
    <code>min</code> or after <code>max</code> are off.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-date-field
        id="sown"
        v-model="sown"
        label="Sown"
        description="The day the seeds went in"
        clearable
      />
      <p class="text-body-small text-medium-emphasis mt-2">v-model: {{ sown }}</p>
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-date-field
        id="harvest"
        v-model="harvest"
        label="First harvest"
        placeholder="Pick a day"
        hint="Between June and October"
        persistent-hint
        min="2026-06-01"
        max="2026-10-31"
        required
      />
      <p class="text-body-small text-medium-emphasis mt-2">v-model: {{ harvest }}</p>
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-date-field label="Locked" readonly model-value="2026-01-31" size="large" />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-date-field label="Disabled" disabled size="small" />
    </fr-col>
  </fr-row>
  <h3 class="text-title-medium mt-8 mb-2">Label inside</h3>
  <p class="text-medium-emphasis mb-4">
    <code>label-position="inside"</code> puts the label in the field: in place of the value while it
    is empty, and at the top edge once it holds one.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-date-field id="inside-sown" v-model="insideSown" label="Sown" label-position="inside" />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-date-field
        id="inside-empty"
        v-model="insideEmpty"
        label="Harvest"
        label-position="inside"
        clearable
      />
    </fr-col>
  </fr-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const weighed = ref<string | null>('07:45');
const watered = ref<string | null>(null);
const evening = ref<string | null>('18:30');
const insideWeighed = ref<string | null>('06:15');
const insideEmpty = ref<string | null>(null);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrTimeField</h2>
  <p class="text-medium-emphasis mb-6">
    A field holding a time of day. Type it (<code>930</code>, <code>9:30</code>,
    <code>9.30pm</code>) and press Enter or leave the field, or open the clock from the button at
    its start or with ArrowDown. v-model is <code>HH:mm</code> on a 24-hour clock, or
    <code>null</code>; text that is no time, or outside <code>min</code> and <code>max</code>, stays
    as typed with an error and leaves the model <code>null</code>.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-time-field
        id="weighed"
        v-model="weighed"
        label="Weighed at"
        description="The time on the scale"
        clearable
      />
      <p class="text-body-small text-medium-emphasis mt-2">v-model: {{ weighed }}</p>
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-time-field
        id="watered"
        v-model="watered"
        label="Watered"
        hint="Between 06:00 and 10:00, every 15 minutes on the clock"
        persistent-hint
        min="06:00"
        max="10:00"
        :step="15"
        required
      />
      <p class="text-body-small text-medium-emphasis mt-2">v-model: {{ watered }}</p>
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-time-field id="evening" v-model="evening" label="Shut in" format="ampm" :step="5" />
      <p class="text-body-small text-medium-emphasis mt-2">v-model: {{ evening }}</p>
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-time-field label="Locked" readonly model-value="12:00" size="large" />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-time-field label="Disabled" disabled size="small" />
    </fr-col>
  </fr-row>
  <h3 class="text-title-medium mt-8 mb-2">Label inside</h3>
  <p class="text-medium-emphasis mb-4">
    <code>label-position="inside"</code> puts the label in the field: in place of the value while it
    is empty, and at the top edge once it holds one.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-time-field
        id="inside-weighed"
        v-model="insideWeighed"
        label="Weighed at"
        label-position="inside"
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-time-field
        id="inside-empty"
        v-model="insideEmpty"
        label="Fed at"
        label-position="inside"
        clearable
      />
    </fr-col>
  </fr-row>
</template>

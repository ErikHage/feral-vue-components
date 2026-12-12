<script setup lang="ts">
import { ref } from 'vue';

const hue = ref<string | null>('#3a7bd5');
const empty = ref<string | null>(null);
const typed = ref<string | null>('blue');
const insideHue = ref<string | null>('#4caf50');
const insideEmpty = ref<string | null>(null);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrColorField</h2>
  <p class="text-medium-emphasis mb-6">
    A colour typed as hex, or picked from the swatch at the start of the field. A picked colour is
    <code>#rrggbb</code> in lower case; text that is not a colour says so under the field. The
    label, rules and sizes are <code>FrTextField</code>'s.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-color-field
        id="hue"
        v-model="hue"
        label="Bed colour"
        description="Shown on the map"
        clearable
        required
      />
      <p class="mt-2">
        v-model: <code id="hue-value">{{ String(hue) }}</code>
      </p>
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-color-field id="empty" v-model="empty" label="No colour yet" placeholder="#rrggbb" />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-color-field id="typed" v-model="typed" label="Not a colour" />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-color-field
        id="small"
        model-value="#e91e63"
        label="Small"
        size="small"
        hint="size small"
        persistent-hint
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-color-field id="large" model-value="#4caf50" label="Large" size="large" />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-color-field id="disabled" model-value="#ff9800" label="Disabled" disabled />
    </fr-col>
  </fr-row>
  <h3 class="text-title-medium mt-8 mb-2">Label inside</h3>
  <p class="text-medium-emphasis mb-4">
    <code>label-position="inside"</code> puts the label in the field: in place of the value while it
    is empty, and at the top edge once it holds one. The icon and required mark go with it; the
    description stays above. <code>FrFieldDefaultsProvider</code> or the plugin's
    <code>labelPosition</code> sets it for many fields.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-color-field
        id="inside-hue"
        v-model="insideHue"
        label="Bed colour"
        label-position="inside"
      />
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-color-field
        id="inside-empty"
        v-model="insideEmpty"
        label="Path colour"
        label-position="inside"
        required
      />
    </fr-col>
  </fr-row>
</template>

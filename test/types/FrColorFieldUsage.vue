<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrColorField's
  own props and events on an imported FrColorField. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import { ref, useTemplateRef } from 'vue';
import { FrColorField, type FrFieldRule } from '../../src';

const hue = ref<string | null>('#3a7bd5');
const notBlack: FrFieldRule[] = [(value: string) => value !== '#000000' || 'Too dark'];
const field = useTemplateRef<InstanceType<typeof FrColorField>>('field');

function picked(value: string | null) {
  return value;
}
</script>

<template>
  <fr-color-field
    id="hue"
    ref="field"
    v-model="hue"
    label="Bed colour"
    description="Shown on the map"
    :rules="notBlack"
    required
    clearable
    hint="Type it or pick it"
    persistent-hint
    size="small"
    width="200"
    @update:model-value="picked"
    @blur="field?.focus()"
  />
  <fr-color-field placeholder="#rrggbb" error="Taken" invalid disabled readonly size="large" />

  <!-- @vue-expect-error a colour field's value is text, not a number -->
  <fr-color-field :model-value="255" />
  <!-- @vue-expect-error a colour field's size is small, large or unset -->
  <fr-color-field size="medium" />
</template>

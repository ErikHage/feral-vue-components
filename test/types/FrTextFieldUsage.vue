<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrTextField's
  own props, events and slot on an imported FrTextField. GlobalComponentsUsage.vue covers the
  global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrTextField, type FrFieldRule } from '../../src';

const name = ref<string | null>('');
const count = ref(3);
const shown = ref(false);
const nameRules: FrFieldRule[] = [(value: string) => value.length < 20 || 'Too long'];
</script>

<template>
  <fr-text-field
    v-model="name"
    label="Name"
    description="As it appears on the label"
    label-icon="mdi-tag"
    label-icon-color="primary"
    :rules="nameRules"
    required
    clearable
    width="320"
  />
  <fr-text-field
    label="Password"
    :type="shown ? 'text' : 'password'"
    :end-icon="shown ? 'mdi-eye' : 'mdi-eye-off'"
    @end-icon-click="shown = !shown"
  />
  <fr-text-field v-model.number="count" type="number" min="1" size="large" suffix="kg" />
  <fr-text-field label="Weight" label-position="inside" />
  <fr-text-field prefix="$" size="small" error="Too much" invalid>
    <template #action><button type="button">Remove</button></template>
  </fr-text-field>

  <!-- @vue-expect-error not one of the input types -->
  <fr-text-field type="colour" />
  <!-- @vue-expect-error size is 'small', 'large' or unset -->
  <fr-text-field size="x-large" />
  <!-- @vue-expect-error the label position is above or inside -->
  <fr-text-field label-position="floating" />
  <!-- @vue-expect-error the label icon colour is one of the tones -->
  <fr-text-field label-icon-color="red" />
</template>

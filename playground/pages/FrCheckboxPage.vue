<script setup lang="ts">
import { ref } from 'vue';

const climbing = ref(true);
const agreed = ref(false);
const picked = ref<number[]>([1]);
const terms = ref(false);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrCheckbox</h2>
  <p class="text-medium-emphasis mb-6">
    A compact, primary checkbox with its own props: <code>v-model</code>, <code>label</code> (or the
    <code>label</code> slot), <code>description</code>, <code>indeterminate</code>,
    <code>error</code>, <code>invalid</code>, <code>required</code>, <code>disabled</code> and
    <code>readonly</code>. A message under it takes space only while there is one.
  </p>
  <v-row>
    <v-col cols="12" md="6">
      <h3 class="text-body-large">Label prop (v-model: {{ climbing }})</h3>
      <fr-checkbox id="climbing" v-model="climbing" label="Climbing" />
      <h3 class="text-body-large mt-4">Label slot (v-model: {{ agreed }})</h3>
      <fr-checkbox v-model="agreed">
        <template #label>
          I agree to the&nbsp;<a href="#/fr-checkbox" @click.stop>terms</a>
        </template>
      </fr-checkbox>
      <h3 class="text-body-large mt-4">Description</h3>
      <fr-checkbox label="Climbing" description="Needs a trellis or a cane to grow up" />
      <h3 class="text-body-large mt-4">Disabled, readonly, indeterminate</h3>
      <fr-checkbox label="Can't touch this" disabled />
      <fr-checkbox label="Readonly, ticked" :model-value="true" readonly />
      <fr-checkbox label="Some of them" indeterminate />
    </v-col>
    <v-col cols="12" md="6">
      <h3 class="text-body-large">Array model (v-model: {{ picked }})</h3>
      <fr-checkbox
        v-for="id in [1, 2, 3]"
        :key="id"
        v-model="picked"
        :value="id"
        :label="`Planting ${id}`"
      />
      <h3 class="text-body-large mt-4">Required (untick it: v-model {{ terms }})</h3>
      <fr-checkbox id="terms" v-model="terms" label="I agree to the terms" required />
      <h3 class="text-body-large mt-4">error and invalid</h3>
      <fr-checkbox id="with-error" label="With a message" error="Pick at least one" />
      <fr-checkbox label="Invalid, no message" invalid />
    </v-col>
  </v-row>
</template>

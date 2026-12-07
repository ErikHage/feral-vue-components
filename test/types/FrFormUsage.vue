<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrForm's
  v-model, submit result, slot scope and exposed functions on an imported FrForm.
  GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref, useTemplateRef } from 'vue';
import { FrBtn, FrForm } from '../../src';

const valid = ref<boolean | null>(null);
const form = useTemplateRef<InstanceType<typeof FrForm>>('form');

function save(passed: boolean) {
  return passed;
}

async function check() {
  const passed: boolean = await form.value!.validate();
  form.value!.reset();
  form.value!.resetValidation();
  return passed;
}

async function checkFromSlot(validate: () => Promise<boolean>) {
  const passed: boolean = await validate();
  return passed;
}
</script>

<template>
  <fr-form ref="form" v-model="valid" validate-on="submit" fast-fail @submit="save">
    <template #default="{ isValid, errors, reset, validate }">
      <fr-btn :disabled="isValid === false" :label="`${errors.length}`" @click="reset" />
      <fr-btn label="Check" @click="check" />
      <fr-btn label="Check here" @click="checkFromSlot(validate)" />
    </template>
  </fr-form>

  <!-- @vue-expect-error v-model is the form's validity: a boolean or null -->
  <fr-form :model-value="'yes'" />
  <!-- @vue-expect-error submit gives whether the fields passed, not the DOM event -->
  <fr-form @submit="(event: SubmitEvent) => event" />
</template>

<script setup lang="ts">
import { ref, useTemplateRef } from 'vue';
import { FrForm } from '../../src';

const required = (value: unknown) => !!value || 'Required';

const bed = ref('');
const watered = ref(false);
const valid = ref<boolean | null>(null);
const lastSubmit = ref<boolean | null>(null);
const lastValidate = ref<boolean | null>(null);
const form = useTemplateRef<InstanceType<typeof FrForm>>('form');
</script>

<template>
  <h2 class="text-headline-small mb-4">FrForm</h2>
  <p class="text-medium-emphasis mb-6">
    Wraps <code>VForm</code>. It never submits the page: submitting checks the fields and emits
    <code>submit</code> with whether they all passed, focusing the first that failed.
    <code>v-model</code> is whether every field passes, and its ref exposes <code>validate</code> (a
    boolean, focusing the first failure too), <code>reset</code> and <code>resetValidation</code>.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        Submit and v-model (valid: <span id="valid">{{ String(valid) }}</span>)
      </h3>
      <fr-form ref="form" v-model="valid" @submit="(result) => (lastSubmit = result)">
        <fr-text-field id="bed" v-model="bed" label="Bed" :rules="[required]" />
        <fr-checkbox v-model="watered" label="The bed is watered" required />
        <fr-btn type="submit" color="primary" label="Save" class="mr-2" />
        <fr-btn
          variant="text"
          label="Validate"
          class="mr-2"
          @click="form?.validate().then((passed) => (lastValidate = passed))"
        />
        <fr-btn variant="text" label="Reset" class="mr-2" @click="form?.reset()" />
        <fr-btn variant="text" label="Clear errors" @click="form?.resetValidation()" />
      </fr-form>
      <p class="mt-4">
        Last submit: <code id="last-submit">{{ lastSubmit ?? 'none' }}</code>, last validate:
        <code id="last-validate">{{ lastValidate ?? 'none' }}</code>
      </p>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Default slot scope, validate-on="submit"</h3>
      <fr-form validate-on="submit">
        <template #default="{ isValid, errors }">
          <fr-autocomplete :options="['Bed 1', 'Bed 2']" label="Plot" :rules="[required]" />
          <fr-btn type="submit" label="Check" />
          <p class="mt-2 text-medium-emphasis">
            isValid: {{ String(isValid) }}, {{ errors.length }} errors
          </p>
        </template>
      </fr-form>
    </fr-col>
  </fr-row>
</template>

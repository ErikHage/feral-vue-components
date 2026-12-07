<script setup lang="ts">
import { useTemplateRef, type VNode } from 'vue';
import { VForm } from 'vuetify/components/VForm';
import type { FrFormSlotScope, VFormValidationResult } from './types';

defineOptions({ name: 'FrForm' });

// Whether every field passes its rules: true, false, or null while some are still unchecked.
// Without a v-model from the caller it is FrForm's own: binding VForm's v-model to a value nobody
// updates would freeze VForm's validity, and with it the default slot's isValid
const model = defineModel<boolean | null>({ default: null });

const emit = defineEmits<{
  /** The form was submitted, such as by Enter in a field, and checked. It fires whether or not every field passed */
  submit: [valid: boolean];
}>();

defineSlots<{
  /** The fields, given the form's state and its validate, reset and resetValidation functions */
  default?: (scope: FrFormSlotScope) => VNode[];
}>();

const form = useTemplateRef<InstanceType<typeof VForm>>('form');

// Focus goes to the first field that needs fixing, so its message is read out
function settle({ valid, errors }: VFormValidationResult): boolean {
  if (!valid && errors.length > 0) {
    document.getElementById(String(errors[0]!.id))?.focus();
  }
  return valid;
}

/** Checks every field against its rules, showing their errors and focusing the first failing field */
async function validate(): Promise<boolean> {
  return settle(await form.value!.validate());
}

// VForm hands the submit event over as a promise of its validation. Preventing it stops VForm
// submitting the page itself once the fields pass; FrForm reports whether they did instead
async function onSubmit(event: SubmitEvent & Promise<VFormValidationResult>) {
  event.preventDefault();
  emit('submit', settle(await event));
}

defineExpose({
  validate,
  /** Clears every field's value and errors */
  reset: (): void => form.value!.reset(),
  /** Clears every field's errors, keeping their values */
  resetValidation: (): void => form.value!.resetValidation(),
});
</script>

<!--
  The caller's other attributes (disabled, readonly, validate-on, fast-fail...) fall through onto
  VForm. The default slot gets VForm's own scope, with FrForm's validate in place of VForm's
-->
<template>
  <v-form ref="form" v-model="model" class="fr-form" @submit="onSubmit">
    <template #default="scope">
      <slot v-bind="{ ...scope, validate }" />
    </template>
  </v-form>
</template>

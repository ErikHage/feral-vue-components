<script setup lang="ts">
import { computed, type PropType, ref, type VNode } from 'vue';
import { VCheckbox } from 'vuetify/components/VCheckbox';
import { requiredTickRules } from '../../utils/required-rules';

// The caller's attributes are bound before the look, so the look wins over them
defineOptions({ name: 'FrCheckbox', inheritAttrs: false });

const props = defineProps({
  /** On or off, or an array that `value` is added to when ticked and taken out of when not */
  modelValue: { type: [Boolean, Array] as PropType<boolean | unknown[]>, default: false },
  /** What an array v-model holds while this checkbox is ticked */
  value: { type: null, default: undefined },
  label: { type: String, default: undefined },
  /** A line of help under the label */
  description: { type: String, default: undefined },
  /** Neither ticked nor unticked, such as a "Select all" over a partly ticked list */
  indeterminate: { type: Boolean, default: false },
  /** Lands on the input */
  id: { type: String, default: undefined },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  /** A message shown under the checkbox in place of the description; marks it invalid */
  error: { type: String, default: undefined },
  /** Marks the checkbox invalid without a message */
  invalid: { type: Boolean, default: false },
  /**
   * Must be ticked, such as agreeing to terms: says so once left unticked, and makes an
   * enclosing form invalid
   */
  required: { type: Boolean, default: false },
});

const emit = defineEmits<{
  /** The new state: a boolean, or the array with `value` added or taken out */
  'update:modelValue': [value: boolean | unknown[]];
}>();

defineSlots<{
  /** The label's content, in place of the `label` prop, such as text with a link. It stays clickable */
  label?: () => VNode[];
}>();

const rules = computed(() => requiredTickRules(props.required));

// Read for whether its own rules, such as required, have failed: Vuetify sets no aria-invalid
const checkbox = ref<InstanceType<typeof VCheckbox> | null>(null);
const ariaInvalid = computed(() =>
  props.invalid || props.error || checkbox.value?.isValid === false ? 'true' : undefined,
);
</script>

<!--
  One compact, primary VCheckbox. The caller's other attributes (class, data-*...) are bound onto
  it first. A message under it takes space only while there is one. The label slot is passed on
  only when given: VCheckbox shows its label prop only without one
-->
<template>
  <v-checkbox
    v-bind="$attrs"
    :id="props.id"
    ref="checkbox"
    class="fr-checkbox fr-field flex-grow-0"
    :model-value="props.modelValue"
    :value="props.value"
    :multiple="Array.isArray(props.modelValue)"
    :label="props.label"
    :indeterminate="props.indeterminate"
    :disabled="props.disabled"
    :readonly="props.readonly"
    :error="props.invalid"
    :error-messages="props.error ? [props.error] : []"
    :aria-invalid="ariaInvalid"
    :aria-required="props.required ? 'true' : undefined"
    :rules="rules"
    color="primary"
    density="compact"
    :hint="props.description"
    :persistent-hint="Boolean(props.description)"
    hide-details="auto"
    @update:model-value="
      (value: unknown) => emit('update:modelValue', value as boolean | unknown[])
    "
  >
    <template v-if="$slots.label" #label>
      <slot name="label" />
    </template>
  </v-checkbox>
</template>

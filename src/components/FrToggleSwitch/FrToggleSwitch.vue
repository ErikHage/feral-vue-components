<script setup lang="ts">
import { computed, type PropType, ref, type VNode } from 'vue';
import { VSwitch } from 'vuetify/components/VSwitch';
import { requiredTickRules } from '../../utils/required-rules';
import type { FrToggleSwitchSize } from './types';

// The caller's attributes are bound before the look, so the look wins over them
defineOptions({ name: 'FrToggleSwitch', inheritAttrs: false });

const props = defineProps({
  /** On or off */
  modelValue: { type: Boolean, default: false },
  label: { type: String, default: undefined },
  /** A line of help under the label */
  description: { type: String, default: undefined },
  /** Lands on the input */
  id: { type: String, default: undefined },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  /** A message shown under the switch in place of the description; marks it invalid */
  error: { type: String, default: undefined },
  /** Marks the switch invalid without a message */
  invalid: { type: Boolean, default: false },
  /**
   * Must be on, such as agreeing to terms: says so once left off, and makes an enclosing form
   * invalid
   */
  required: { type: Boolean, default: false },
  /** small: a narrower track and thumb, for a dense row such as a table's */
  size: {
    type: String as PropType<FrToggleSwitchSize>,
    default: undefined,
    validator: (value: string) => ['small'].includes(value),
  },
});

const emit = defineEmits<{
  /** The new state */
  'update:modelValue': [value: boolean];
}>();

defineSlots<{
  /** The label's content, in place of the `label` prop, such as an icon. It stays clickable */
  label?: () => VNode[];
}>();

const rules = computed(() => requiredTickRules(props.required));

// Read for whether its own rules, such as required, have failed: Vuetify sets no aria-invalid
const toggle = ref<InstanceType<typeof VSwitch> | null>(null);
const ariaInvalid = computed(() =>
  props.invalid || props.error || toggle.value?.isValid === false ? 'true' : undefined,
);
</script>

<!--
  One compact, primary, inset VSwitch. The caller's other attributes (class, data-*...) are bound
  onto it first. A message under it takes space only while there is one. The label slot is passed
  on only when given: VSwitch shows its label prop only without one
-->
<template>
  <v-switch
    v-bind="$attrs"
    :id="props.id"
    ref="toggle"
    class="fr-toggle-switch fr-field flex-grow-0"
    :class="{ 'fr-toggle-switch--small': props.size === 'small' }"
    :model-value="props.modelValue"
    :label="props.label"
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
    inset
    @update:model-value="(value: unknown) => emit('update:modelValue', Boolean(value))"
  >
    <template v-if="$slots.label" #label>
      <slot name="label" />
    </template>
  </v-switch>
</template>

<style>
/* The inset switch at about two thirds of its size, the thumb still centred in the track */
.fr-toggle-switch--small .v-selection-control__wrapper {
  width: 36px;
}

.fr-toggle-switch--small .v-switch__track {
  min-width: 36px;
  height: 20px;
}

.fr-toggle-switch--small .v-switch__thumb {
  width: 14px;
  height: 14px;
}

.fr-toggle-switch--small .v-selection-control__input {
  width: 20px;
  height: 20px;
}

.fr-toggle-switch--small .v-label {
  font-size: 0.875rem;
}
</style>

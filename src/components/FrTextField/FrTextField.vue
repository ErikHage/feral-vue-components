<script setup lang="ts">
import { type PropType, ref, type VNode } from 'vue';
import { VIcon } from 'vuetify/components/VIcon';
import { VTextField } from 'vuetify/components/VTextField';
import { FrFieldGroup } from '../FrFieldGroup';
import {
  fieldLook,
  type FrFieldRule,
  type FrFieldSize,
  LABEL_POSITION_PROP,
  LABEL_PROPS,
  useFieldLabelling,
} from '../../utils/field-labelling';
import { FieldInsideLabel } from '../../utils/field-inside-label';
import { FieldClearIcon } from '../../utils/field-clear';
import { requiredRules } from '../../utils/required-rules';
import type { FrTextFieldType } from './types';

defineOptions({ name: 'FrTextField', inheritAttrs: false });

const props = defineProps({
  ...LABEL_PROPS,
  ...LABEL_POSITION_PROP,
  modelValue: { type: [String, Number] as PropType<string | number | null>, default: undefined },
  type: {
    type: String as PropType<FrTextFieldType>,
    default: 'text',
    validator: (value: string) =>
      [
        'text',
        'number',
        'email',
        'url',
        'password',
        'search',
        'tel',
        'date',
        'time',
        'datetime-local',
        'month',
      ].includes(value),
  },
  min: { type: [Number, String], default: undefined },
  max: { type: [Number, String], default: undefined },
  placeholder: { type: String, default: undefined },
  /** Shown under the field while it has focus, or always with persistentHint */
  hint: { type: String, default: undefined },
  persistentHint: { type: Boolean, default: false },
  /** A message shown under the field in place of the hint; marks the field invalid */
  error: { type: String, default: undefined },
  /** Marks the field invalid without a message */
  invalid: { type: Boolean, default: false },
  /** Text before the value inside the field, such as a currency symbol; always shown */
  prefix: { type: String, default: undefined },
  /** Text after the value inside the field, such as a unit; always shown */
  suffix: { type: String, default: undefined },
  /** An mdi icon at the start of the field */
  icon: { type: String, default: undefined },
  /** An mdi icon at the end of the field; clicking it emits end-icon-click */
  endIcon: { type: String, default: undefined },
  clearable: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  /**
   * Says so under the field once it is left empty, marks the label, and makes an enclosing form
   * invalid
   */
  required: { type: Boolean, default: false },
  /** Vuetify rules, checked after required */
  rules: { type: Array as PropType<readonly FrFieldRule[]>, default: () => [] },
  /** Lands on the input; generated when not given, so the label can point at it */
  id: { type: String, default: undefined },
  /** 'small' and unset are compact, 'small' with a small label; 'large' is comfortable */
  size: {
    type: String as PropType<FrFieldSize>,
    default: undefined,
    validator: (value: string) => ['small', 'large'].includes(value),
  },
});

const emit = defineEmits<{
  /** The text as typed, or null once cleared */
  'update:modelValue': [value: string | null];
  /** The end icon was clicked */
  endIconClick: [event: MouseEvent];
}>();

defineSlots<{
  /** Inside the field before the value, in place of the icon, such as a button */
  start?: () => VNode[];
  /** Beside the input, lined up with it rather than with its message, such as a remove button */
  action?: () => VNode[];
}>();

const field = ref<InstanceType<typeof VTextField> | null>(null);
const { fieldId, groupAttrs, fieldAttrs, insideLabel } = useFieldLabelling(props, field, {
  canBeInside: true,
});

defineExpose({
  /** Moves focus into the input */
  focus: () => field.value?.focus(),
});
</script>

<!--
  The label, description and required mark go above the field through FrFieldGroup, or with
  labelPosition 'inside' the label and mark go in Vuetify's floating label and only the
  description stays above. The caller's class and style land on that group; its other attributes (listeners, aria-*, counter,
  maxlength...) go on to VTextField, before the look, so the look always wins
-->
<template>
  <fr-field-group v-bind="groupAttrs" class="fr-text-field">
    <v-text-field
      v-bind="{ ...fieldAttrs, ...fieldLook(size) }"
      :id="fieldId"
      ref="field"
      class="fr-field"
      :model-value="modelValue"
      :type="type"
      :min="min"
      :max="max"
      :placeholder="placeholder"
      :hint="hint"
      :persistent-hint="persistentHint"
      :rules="[...requiredRules(required), ...rules]"
      :error-messages="error ? [error] : []"
      :error="invalid"
      :prepend-inner-icon="icon"
      :append-inner-icon="endIcon"
      :suffix="suffix"
      :clearable="clearable"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      hide-details="auto"
      @update:model-value="(value: string | null) => emit('update:modelValue', value)"
      @click:append-inner="(event: MouseEvent) => emit('endIconClick', event)"
    >
      <!-- Vuetify draws this slot in place of the start icon, so the icon is drawn here too -->
      <template v-if="prefix || $slots.start" #prepend-inner>
        <slot name="start">
          <v-icon v-if="icon" :icon="icon" class="me-2" />
        </slot>
        <span
          v-if="prefix"
          class="fr-text-field__prefix text-body-medium text-medium-emphasis font-weight-medium"
        >
          {{ prefix }}
        </span>
      </template>
      <template v-if="clearable" #clear="{ props: clearActions }">
        <field-clear-icon :label="label" :actions="clearActions" />
      </template>
      <template v-if="$slots.action" #append>
        <slot name="action" />
      </template>
      <template v-if="insideLabel" #label>
        <field-inside-label v-bind="insideLabel" />
      </template>
    </v-text-field>
  </fr-field-group>
</template>

<!-- Not scoped: it styles the button a caller puts in the action slot -->
<style>
/* A filled or tonal icon button beside the input, such as a filter button, is as tall as the
   input and square */
.fr-text-field .v-input__append:has(> .v-btn--icon:not(.v-btn--variant-text)) {
  padding-top: 0;
  align-items: stretch;
}

.fr-text-field .v-input__append > .v-btn--icon:not(.v-btn--variant-text) {
  height: auto;
  width: auto;
  aspect-ratio: 1;
}
</style>

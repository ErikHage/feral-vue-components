<script setup lang="ts">
import { type PropType, ref } from 'vue';
import { VTextarea } from 'vuetify/components/VTextarea';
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
import { requiredRules } from '../../utils/required-rules';

defineOptions({ name: 'FrTextarea', inheritAttrs: false });

const props = defineProps({
  ...LABEL_PROPS,
  ...LABEL_POSITION_PROP,
  modelValue: { type: String, default: undefined },
  /** How many lines tall it starts */
  rows: { type: [Number, String], default: 3 },
  /** Grow with the text instead of scrolling */
  autoGrow: { type: Boolean, default: false },
  placeholder: { type: String, default: undefined },
  /** Shown under the field while it has focus, or always with persistentHint */
  hint: { type: String, default: undefined },
  persistentHint: { type: Boolean, default: false },
  /** A message shown under the field in place of the hint; marks the field invalid */
  error: { type: String, default: undefined },
  /** Marks the field invalid without a message */
  invalid: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  /**
   * Says so under the field once it is left empty, marks the label, and makes an enclosing form
   * invalid
   */
  required: { type: Boolean, default: false },
  /** Vuetify rules, checked after required */
  rules: { type: Array as PropType<readonly FrFieldRule[]>, default: () => [] },
  /** Lands on the textarea; generated when not given, so the label can point at it */
  id: { type: String, default: undefined },
  /** 'small' and unset are compact, 'small' with a small label; 'large' is comfortable */
  size: {
    type: String as PropType<FrFieldSize>,
    default: undefined,
    validator: (value: string) => ['small', 'large'].includes(value),
  },
});

const emit = defineEmits<{
  /** The text as typed */
  'update:modelValue': [value: string];
}>();

defineSlots<Record<never, never>>();

const field = ref<InstanceType<typeof VTextarea> | null>(null);
const { fieldId, groupAttrs, fieldAttrs, insideLabel } = useFieldLabelling(props, field, {
  canBeInside: true,
});

defineExpose({
  /** Moves focus into the textarea */
  focus: () => field.value?.focus(),
});
</script>

<!--
  The label, description and required mark go above the field through FrFieldGroup, or the
  label inside it, as FrTextField's. The caller's class and style land on that group; its other attributes (listeners,
  aria-*, counter, maxlength...) go on to VTextarea, before the look, so the look always wins
-->
<template>
  <fr-field-group v-bind="groupAttrs" class="fr-textarea">
    <v-textarea
      v-bind="{ ...fieldAttrs, ...fieldLook(size) }"
      :id="fieldId"
      ref="field"
      class="fr-field"
      :model-value="modelValue"
      :rows="rows"
      :auto-grow="autoGrow"
      :placeholder="placeholder"
      :hint="hint"
      :persistent-hint="persistentHint"
      :rules="[...requiredRules(required), ...rules]"
      :error-messages="error ? [error] : []"
      :error="invalid"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      hide-details="auto"
      @update:model-value="(value: string) => emit('update:modelValue', value)"
    >
      <template v-if="insideLabel" #label>
        <field-inside-label v-bind="insideLabel" />
      </template>
    </v-textarea>
  </fr-field-group>
</template>

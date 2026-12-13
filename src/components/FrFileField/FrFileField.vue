<script setup lang="ts">
import { computed, type PropType, ref } from 'vue';
import { VFileInput } from 'vuetify/components/VFileInput';
import { FrFieldGroup } from '../FrFieldGroup';
import { FieldClearIcon } from '../../utils/field-clear';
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
import { useFrLabels } from '../FrLabelsProvider/labels';

defineOptions({ name: 'FrFileField', inheritAttrs: false });

const labels = useFrLabels();

const props = defineProps({
  ...LABEL_PROPS,
  ...LABEL_POSITION_PROP,
  /** The chosen File, or null; an array of them with multiple. The host reads their content */
  modelValue: { type: [Object, Array] as PropType<File | File[] | null>, default: null },
  /** The file types offered, as the input's accept attribute, such as ".csv" or "text/csv" */
  accept: { type: String, default: undefined },
  multiple: { type: Boolean, default: false },
  /** Shown in the field until a file is chosen; "Choose a file" (or "Choose files") by default */
  placeholder: { type: String, default: undefined },
  /** Shown under the field while it has focus, or always with persistentHint */
  hint: { type: String, default: undefined },
  persistentHint: { type: Boolean, default: false },
  /** A message shown under the field in place of the hint; marks the field invalid */
  error: { type: String, default: undefined },
  /** Marks the field invalid without a message */
  invalid: { type: Boolean, default: false },
  /** An mdi icon at the start of the field */
  icon: { type: String, default: 'mdi-paperclip' },
  /** Shows each file's size beside its name */
  showSize: { type: Boolean, default: false },
  clearable: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  /**
   * Says so under the field once it is left empty, marks the label, and makes an enclosing form
   * invalid
   */
  required: { type: Boolean, default: false },
  /** Vuetify rules, checked after required, given the files as v-model has them */
  rules: { type: Array as PropType<readonly FrFieldRule[]>, default: () => [] },
  /** Lands on the native file input; generated when not given, so the label can point at it */
  id: { type: String, default: undefined },
  /** 'small' and unset are compact, 'small' with a small label; 'large' is comfortable */
  size: {
    type: String as PropType<FrFieldSize>,
    default: undefined,
    validator: (value: string) => ['small', 'large'].includes(value),
  },
});

const emit = defineEmits<{
  /** The chosen File or null, or an array of them with multiple */
  'update:modelValue': [value: File | File[] | null];
}>();

defineSlots<Record<never, never>>();

// Chosen files keep their whole name (Vuetify cuts the middle out of anything over 22
// characters by default), so a driver can find the name it chose; only the field's width cuts
// it short, on screen
const FULL_NAME = 1000;

const field = ref<InstanceType<typeof VFileInput> | null>(null);
const { fieldId, groupAttrs, fieldAttrs, insideLabel } = useFieldLabelling(props, field, {
  canBeInside: true,
});

// Vuetify hands back a File or an array depending on multiple, and nothing once cleared; the
// host always gets one shape
function normalise(value: File | File[] | null | undefined): File | File[] | null {
  const files = Array.isArray(value) ? value : value ? [value] : [];
  return props.multiple ? files : (files[0] ?? null);
}

// Vuetify hands rules a File or undefined unless multiple; they get v-model's shape instead
const fileRules = computed(() =>
  props.rules.map((rule): FrFieldRule =>
    typeof rule === 'function'
      ? (((value: File | File[] | null | undefined) => rule(normalise(value))) as FrFieldRule)
      : rule,
  ),
);

defineExpose({
  /** Moves focus to the file input */
  focus: () => field.value?.focus(),
});
</script>

<!--
  The label, description and required mark go above the field through FrFieldGroup, or the
  label inside it, as FrTextField's. The caller's class and style land on that group; its other attributes go on to VFileInput, before
  the look, so the look always wins. The whole field opens the file picker
-->
<template>
  <fr-field-group v-bind="groupAttrs" class="fr-file-field">
    <v-file-input
      v-bind="{ ...fieldAttrs, ...fieldLook(size) }"
      :id="fieldId"
      ref="field"
      class="fr-field"
      :model-value="modelValue"
      :accept="accept"
      :multiple="multiple"
      :placeholder="
        placeholder ?? (multiple ? labels.fileField.chooseMany : labels.fileField.chooseOne)
      "
      :hint="hint"
      :persistent-hint="persistentHint"
      :rules="[...requiredRules(required), ...fileRules]"
      :error-messages="error ? [error] : []"
      :error="invalid"
      prepend-icon=""
      :prepend-inner-icon="icon"
      :show-size="showSize"
      :truncate-length="FULL_NAME"
      :clearable="clearable && !readonly"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      hide-details="auto"
      @update:model-value="
        (value: File | File[] | null | undefined) => emit('update:modelValue', normalise(value))
      "
    >
      <template v-if="clearable && !readonly" #clear="{ props: clearActions }">
        <field-clear-icon :label="label" :actions="clearActions" />
      </template>
      <!-- One line, as the other fields are: a name too long for the field ends in an ellipsis
           and shows in full on hover -->
      <template #selection="{ fileNames }">
        <span class="fr-file-field__names" :title="fileNames.join(', ')">
          {{ fileNames.join(', ') }}
        </span>
      </template>
      <template v-if="insideLabel" #label>
        <field-inside-label v-bind="insideLabel" />
      </template>
    </v-file-input>
  </fr-field-group>
</template>

<style>
.fr-file-field .v-field {
  cursor: pointer;
}

.fr-file-field__names {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>

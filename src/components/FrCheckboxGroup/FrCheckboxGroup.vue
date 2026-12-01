<script setup lang="ts">
import { type PropType, useId, type VNode } from 'vue';
import { FrCheckbox } from '../FrCheckbox';
import { FrFieldGroup } from '../FrFieldGroup';
import type { FrFieldGroupIconColor } from '../FrFieldGroup';
import type { FrCheckboxGroupOption } from './types';

defineOptions({ name: 'FrCheckboxGroup' });

const props = defineProps({
  /** The values of the ticked options */
  modelValue: { type: Array as PropType<unknown[]>, default: () => [] },
  /** The options, each a checkbox: plain values, or objects */
  options: { type: Array as PropType<FrCheckboxGroupOption[]>, default: () => [] },
  /** The key of an object option's label */
  optionLabel: { type: String, default: 'label' },
  /** The key of an object option's value */
  optionValue: { type: String, default: 'value' },
  /** The label above the group, naming it for assistive technology too */
  label: { type: String, default: undefined },
  /** A line of help under the label, describing the group for assistive technology too */
  description: { type: String, default: undefined },
  /** Marks the label with an asterisk. It doesn't check that an option is ticked */
  required: { type: Boolean, default: false },
  /** An icon before the label, as an mdi name */
  labelIcon: { type: String, default: undefined },
  /** The label icon's colour, one of the tones */
  labelIconColor: {
    type: String as PropType<FrFieldGroupIconColor>,
    default: undefined,
    validator: (value: string) =>
      ['primary', 'success', 'info', 'warning', 'danger'].includes(value),
  },
  /** Given, each checkbox gets this followed by its option's value as its id */
  idPrefix: { type: String, default: undefined },
  /** Shown in place of the checkboxes when there are no options */
  emptyText: { type: String, default: undefined },
  /** Disables every checkbox */
  disabled: { type: Boolean, default: false },
});

const emit = defineEmits<{
  /** The values of the ticked options, after one is ticked or unticked */
  'update:modelValue': [value: unknown[]];
}>();

defineSlots<{
  /** After the checkboxes, in the same row: a "Select all" link, say */
  append?: () => VNode[];
}>();

// The group names itself by these, so FrFieldGroup's label and description take them
const id = useId();
const labelId = `${id}-label`;
const descriptionId = `${id}-description`;

function isPlain(option: FrCheckboxGroupOption): option is string | number | boolean | null {
  return option === null || typeof option !== 'object';
}

function labelOf(option: FrCheckboxGroupOption) {
  return isPlain(option) ? option : option[props.optionLabel];
}

function valueOf(option: FrCheckboxGroupOption) {
  return isPlain(option) ? option : option[props.optionValue];
}
</script>

<!--
  A labelled row of checkboxes, one per option, wrapping when they don't fit, whose v-model is the
  ticked options' values. The caller's attributes fall through onto FrFieldGroup's root div
-->
<template>
  <fr-field-group
    class="fr-checkbox-group"
    :label="label"
    :label-id="labelId"
    :description="description"
    :description-id="descriptionId"
    :required="required"
    :icon="labelIcon"
    :icon-color="labelIconColor"
  >
    <div
      v-if="!options.length && emptyText"
      class="fr-checkbox-group__empty text-body-small text-medium-emphasis"
    >
      {{ emptyText }}
    </div>
    <div
      v-else
      role="group"
      :aria-labelledby="label ? labelId : undefined"
      :aria-describedby="description ? descriptionId : undefined"
      class="fr-checkbox-group__options d-flex flex-wrap align-center ga-2"
    >
      <fr-checkbox
        v-for="option in options"
        :id="idPrefix ? `${idPrefix}${valueOf(option)}` : undefined"
        :key="String(valueOf(option))"
        :model-value="modelValue"
        :value="valueOf(option)"
        :label="String(labelOf(option))"
        :disabled="disabled"
        hide-details
        @update:model-value="(value: unknown) => emit('update:modelValue', value as unknown[])"
      />
      <slot name="append" />
    </div>
  </fr-field-group>
</template>

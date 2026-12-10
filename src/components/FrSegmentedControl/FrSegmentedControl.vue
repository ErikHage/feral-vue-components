<script setup lang="ts">
import { computed, type PropType, useAttrs, useId, type VNode } from 'vue';
import { VBtn } from 'vuetify/components/VBtn';
import { VBtnToggle } from 'vuetify/components/VBtnToggle';
import { FrFieldGroup } from '../FrFieldGroup';
import { cssLength } from '../../utils/css-length';
import { LABEL_PROPS } from '../../utils/field-labelling';
import { type FrOptionReader, readOption } from '../../utils/field-options';
import type { FrSegmentedControlSize } from './types';

// Class and style lay out the field group; every other attribute goes on to the button bar
defineOptions({ name: 'FrSegmentedControl', inheritAttrs: false });

// A few options side by side in one bar, one of them picked (or several with multiple), such as
// a chart's Day, Week and Month
const props = defineProps({
  ...LABEL_PROPS,
  /** The picked option's value, or an array of them with multiple */
  modelValue: { type: null as unknown as PropType<unknown>, default: undefined },
  /** Plain values, or objects read through optionLabel and optionValue */
  options: { type: Array as PropType<readonly unknown[]>, required: true },
  /** The key of each option's label, or a function giving it */
  optionLabel: {
    type: [String, Function] as PropType<FrOptionReader<unknown, string | number>>,
    default: 'label',
  },
  /** The key of each option's value, or a function giving it */
  optionValue: {
    type: [String, Function] as PropType<FrOptionReader<unknown, unknown>>,
    default: 'value',
  },
  /** The key of whether each option can't be picked, or a function giving it */
  optionDisabled: {
    type: [String, Function] as PropType<FrOptionReader<unknown, boolean | undefined>>,
    default: undefined,
  },
  /** Given, each option's button gets this followed by its value as its id */
  idPrefix: { type: String, default: undefined },
  /** Lets the picked option be clicked off, leaving nothing picked */
  clearable: { type: Boolean, default: false },
  /** Picks several, modelling an array */
  multiple: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  /** As tall as the labelled fields beside it in a row, as FrBtn's fieldHeight is */
  fieldHeight: { type: Boolean, default: false },
  /** small is 28px, large 44px; unset, as tall as a standard FrBtn (36px) */
  size: {
    type: String as PropType<FrSegmentedControlSize>,
    default: undefined,
    validator: (value: string) => ['small', 'large'].includes(value),
  },
});

const emit = defineEmits<{
  /** The picked value, or the array of them with multiple */
  'update:modelValue': [value: unknown];
}>();

const slots = defineSlots<{
  /** An option's content, in place of its label, which still names it */
  option?: (scope: { option: unknown; index: number }) => VNode[];
}>();

const attrs = useAttrs();
const id = useId();
const labelId = `${id}-label`;
const descriptionId = `${id}-description`;

const groupStyle = computed(() =>
  props.width === undefined
    ? attrs.style
    : [attrs.style, { width: cssLength(props.width), flex: '0 0 auto' }],
);

const barAttrs = computed(() => {
  const rest: Record<string, unknown> = { ...attrs };
  delete rest.class;
  delete rest.style;
  return rest;
});

function isPlain(option: unknown) {
  return option === null || typeof option !== 'object';
}

function read(option: unknown, reader: FrOptionReader) {
  if (typeof reader === 'function') {
    return reader(option);
  }
  return isPlain(option) ? option : readOption(option, reader);
}

function labelOf(option: unknown) {
  return read(option, props.optionLabel as FrOptionReader);
}

function valueOf(option: unknown) {
  return read(option, props.optionValue as FrOptionReader);
}

function disabledOf(option: unknown) {
  return Boolean(readOption(option, props.optionDisabled as FrOptionReader | undefined));
}

/** Told to assistive technology, and to acceptance drivers, through aria-pressed */
function isSelected(option: unknown) {
  const value = valueOf(option);
  const model: unknown = props.modelValue;
  return Array.isArray(model) ? model.includes(value) : model === value;
}
</script>

<!--
  The label above, as every feral field's, then one VBtnToggle: bordered, divided and rounded lg
  as FrButtonGroup is, its picked buttons filled primary. Compact, so it is as tall as an FrBtn
  beside it (36px); small and large pinned to 28px and 44px. A group named by the label
-->
<template>
  <fr-field-group
    class="fr-segmented-control"
    :class="[
      attrs.class,
      {
        'fr-segmented-control--field-height': props.fieldHeight,
        [`fr-segmented-control--${props.size}`]: props.size,
      },
    ]"
    :style="groupStyle"
    :label="props.label"
    :label-id="labelId"
    :description="props.description"
    :description-id="descriptionId"
    :icon="props.labelIcon"
    :icon-color="props.labelIconColor"
    :size="props.labelSize"
  >
    <v-btn-toggle
      v-bind="barAttrs"
      role="group"
      :aria-labelledby="props.label ? labelId : undefined"
      :aria-describedby="props.description ? descriptionId : undefined"
      :model-value="props.modelValue"
      :mandatory="!props.clearable"
      :multiple="props.multiple"
      :disabled="props.disabled"
      color="primary"
      variant="flat"
      :density="props.size === 'large' ? 'default' : 'compact'"
      rounded="lg"
      border
      divided
      @update:model-value="(value: unknown) => emit('update:modelValue', value)"
    >
      <v-btn
        v-for="(option, index) in props.options"
        :id="props.idPrefix ? `${props.idPrefix}${valueOf(option)}` : undefined"
        :key="String(valueOf(option))"
        :value="valueOf(option)"
        :aria-pressed="String(isSelected(option))"
        :aria-label="slots.option ? String(labelOf(option)) : undefined"
        :disabled="disabledOf(option)"
        :size="props.size === 'small' ? 'small' : 'default'"
      >
        <slot name="option" :option="option" :index="index">{{ labelOf(option) }}</slot>
      </v-btn>
    </v-btn-toggle>
  </fr-field-group>
</template>

<style>
.fr-segmented-control--small > .v-btn-group {
  height: 28px;
}

.fr-segmented-control--large > .v-btn-group {
  height: 44px;
}

/* Stretches to the row, so the options take their height from the fields beside them */
@layer vuetify-components {
  .fr-segmented-control.fr-segmented-control--field-height {
    display: flex;
    flex-direction: column;
    align-self: stretch;
    flex-shrink: 0;
  }
}

.fr-segmented-control--field-height > .v-btn-group {
  flex: 1 1 auto;
  height: auto;
}

.fr-segmented-control--field-height > .v-btn-group > .v-btn {
  height: auto;
}
</style>

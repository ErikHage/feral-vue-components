<script setup lang="ts">
import type { PropType, VNode } from 'vue';
import { VChip } from 'vuetify/components/VChip';
import { VChipGroup } from 'vuetify/components/VChipGroup';
import { vuetifyColor } from '../../utils/colors';
import { type FrOptionReader, readOption } from '../../utils/field-options';
import type { FrChipGroupSize } from './types';

// The caller's attributes are bound before the look, so the look wins over them
defineOptions({ name: 'FrChipGroup', inheritAttrs: false });

// A row of chips to pick one or more of, such as a filter
const props = defineProps({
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
  /**
   * The key of each option's colour, picked or not, or a function giving it: a tone or a hue.
   * None is neutral
   */
  optionColor: {
    type: [String, Function] as PropType<FrOptionReader<unknown, string | undefined>>,
    default: undefined,
  },
  /** The key of each option's icon before its label, or a function giving it: an mdi name */
  optionIcon: {
    type: [String, Function] as PropType<FrOptionReader<unknown, string | undefined>>,
    default: undefined,
  },
  /** Given, each chip gets this followed by its option's value as its id */
  idPrefix: { type: String, default: undefined },
  /** Lets the last picked chip be clicked off, leaving nothing picked */
  clearable: { type: Boolean, default: false },
  /** Picks several, modelling an array */
  multiple: { type: Boolean, default: false },
  /** Wraps onto further lines, rather than scrolling sideways */
  wrap: { type: Boolean, default: false },
  /** Fills the picked chips solid, where telling them apart at a glance matters more than calm */
  emphasizeSelected: { type: Boolean, default: false },
  size: {
    type: String as PropType<FrChipGroupSize>,
    default: 'small',
    validator: (value: string) => ['x-small', 'small', 'large'].includes(value),
  },
});

const emit = defineEmits<{
  /** The picked value, or the array of them with multiple */
  'update:modelValue': [value: unknown];
}>();

defineSlots<{
  /** A chip's content, in place of its option's label */
  option?: (scope: { option: unknown; index: number }) => VNode[];
}>();

function isPlain(option: unknown) {
  return option === null || typeof option !== 'object';
}

function labelOf(option: unknown) {
  return isPlain(option) ? option : readOption(option, props.optionLabel as FrOptionReader);
}

function valueOf(option: unknown) {
  if (typeof props.optionValue === 'function') {
    return props.optionValue(option);
  }
  return isPlain(option) ? option : readOption(option, props.optionValue);
}

function colorOf(option: unknown) {
  return readOption(option, props.optionColor as FrOptionReader) as string | undefined;
}

function iconOf(option: unknown) {
  return (
    (readOption(option, props.optionIcon as FrOptionReader) as string | undefined) || undefined
  );
}

/** Told to assistive technology, and to acceptance drivers, through aria-pressed */
function isSelected(option: unknown) {
  const value = valueOf(option);
  const model: unknown = props.modelValue;
  return Array.isArray(model) ? model.includes(value) : model === value;
}
</script>

<!--
  One VChipGroup with a filter chip per option. The caller's other attributes (aria-label, id,
  class...) are bound onto the group first. A chip's colour applies while it is picked, its
  base colour while it is not; with emphasize-selected, a picked chip is filled
-->
<template>
  <v-chip-group
    v-bind="$attrs"
    class="fr-chip-group"
    role="group"
    :model-value="props.modelValue"
    :mandatory="!props.clearable"
    :multiple="props.multiple"
    :column="props.wrap"
    @update:model-value="(value: unknown) => emit('update:modelValue', value)"
  >
    <v-chip
      v-for="(option, index) in props.options"
      :id="props.idPrefix ? `${props.idPrefix}${valueOf(option)}` : undefined"
      :key="String(valueOf(option))"
      class="fr-chip"
      :value="valueOf(option)"
      role="button"
      :aria-pressed="String(isSelected(option))"
      :color="vuetifyColor(colorOf(option) ?? (props.emphasizeSelected ? 'primary' : undefined))"
      :base-color="vuetifyColor(colorOf(option))"
      :size="props.size"
      :prepend-icon="iconOf(option)"
      :variant="props.emphasizeSelected && isSelected(option) ? 'flat' : 'tonal'"
      filter
    >
      <slot name="option" :option="option" :index="index">{{ labelOf(option) }}</slot>
    </v-chip>
  </v-chip-group>
</template>

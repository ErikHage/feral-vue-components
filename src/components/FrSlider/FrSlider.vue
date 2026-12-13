<script setup lang="ts">
import { computed, type PropType } from 'vue';
import { VSlider } from 'vuetify/components/VSlider';
import { FrFieldGroup } from '../FrFieldGroup';
import { isColor, vuetifyColor } from '../../utils/colors';
import { LABEL_PROPS, useFieldLabelling } from '../../utils/field-labelling';
import type { FrSliderColor, FrSliderTicks } from './types';

// Class and style lay out the field group; every other attribute goes on to VSlider
defineOptions({ name: 'FrSlider', inheritAttrs: false });

// Picks a number along a track by dragging, or with the arrow keys. It reports the value as it
// moves, and once more with end when let go
const props = defineProps({
  ...LABEL_PROPS,
  modelValue: { type: Number, default: 0 },
  /** Lands on VSlider's input; generated when not given */
  id: { type: String, default: undefined },
  min: { type: [Number, String], default: 0 },
  max: { type: [Number, String], default: 100 },
  step: { type: [Number, String], default: 1 },
  /** Marks along the track: values, or values each with a label shown under it */
  ticks: { type: [Array, Object] as PropType<FrSliderTicks>, default: undefined },
  /** A tone, a hue or an app's colour */
  color: {
    type: String as PropType<FrSliderColor>,
    default: 'primary',
    validator: (value: string) => isColor(value),
  },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
});

const emit = defineEmits<{
  /** The value, as the thumb moves */
  'update:modelValue': [value: number];
  /** The value, once the thumb is let go */
  end: [value: number];
}>();

const { fieldId, groupAttrs, fieldAttrs } = useFieldLabelling(props);

// With labelled ticks, assistive technology reads the value out by its label, such as Two
// rather than 2
const tickLabels = computed(() =>
  props.ticks && !Array.isArray(props.ticks) ? (props.ticks as Record<number, string>) : undefined,
);

function valueText({ value }: { value: number }): string {
  return (tickLabels.value as Record<number, string>)[value] ?? String(value);
}
</script>

<!--
  The label above the slider, as every feral field's. The thumb is named by the label too: VSlider
  names it by `name`
-->
<template>
  <fr-field-group v-bind="groupAttrs" class="fr-slider">
    <v-slider
      v-bind="fieldAttrs"
      :id="fieldId"
      class="fr-field"
      :model-value="props.modelValue"
      :name="props.label"
      :min="props.min"
      :max="props.max"
      :step="props.step"
      :ticks="props.ticks as never"
      :show-ticks="props.ticks ? 'always' : false"
      :value-format="tickLabels ? valueText : undefined"
      :color="vuetifyColor(props.color)"
      :disabled="props.disabled"
      :readonly="props.readonly"
      density="compact"
      hide-details
      @update:model-value="(value: number) => emit('update:modelValue', value)"
      @end="(value: number) => emit('end', value)"
    />
  </fr-field-group>
</template>

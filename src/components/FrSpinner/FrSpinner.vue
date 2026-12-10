<script setup lang="ts">
import { computed, type PropType } from 'vue';
import { VProgressCircular } from 'vuetify/components/VProgressCircular';
import { isColor, vuetifyColor } from '../../utils/colors';
import type { FrSpinnerColor, FrSpinnerSize } from './types';
import { useFrLabels } from '../FrLabelsProvider/labels';

// The caller's attributes (an id, a class...) are bound before FrSpinner's own props, so its own
// win: it always spins
defineOptions({ name: 'FrSpinner', inheritAttrs: false });

const labels = useFrLabels();

// Shows that something is loading
const props = defineProps({
  /** In pixels, or small (24), large (48) or x-large (64); 32 unset */
  size: {
    type: [Number, String] as PropType<FrSpinnerSize>,
    default: undefined,
    validator: (value: number | string) =>
      typeof value === 'number' ||
      /^\d+$/.test(value) ||
      ['small', 'large', 'x-large'].includes(value),
  },
  /** A tone, a hue, or contrast for a spinner on a coloured surface: it takes the text's colour */
  color: {
    type: String as PropType<FrSpinnerColor>,
    default: 'primary',
    validator: (value: string) => isColor(value) || value === 'contrast',
  },
  /** A 2px ring rather than 4px, suiting a small spinner inside a field or a button */
  thin: { type: Boolean, default: false },
  /** What is loading, for assistive technology, such as Loading plants */
  label: { type: String, default: undefined },
});

// contrast, and neutral, leave Vuetify's colour unset, so the ring is drawn in the text's colour
const color = computed(() => (props.color === 'contrast' ? undefined : vuetifyColor(props.color)));
</script>

<!-- A spinning VProgressCircular, announced as a progress bar named by the label -->
<template>
  <v-progress-circular
    v-bind="$attrs"
    class="fr-spinner"
    indeterminate
    :size="props.size"
    :width="props.thin ? 2 : undefined"
    :color="color"
    :aria-label="props.label ?? labels.loading"
  />
</template>

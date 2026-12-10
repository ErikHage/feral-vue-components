<script setup lang="ts">
import { computed, type PropType } from 'vue';
import { VSkeletonLoader } from 'vuetify/components/VSkeletonLoader';
import type { FrSkeletonVariant } from './types';
import { useFrLabels } from '../FrLabelsProvider/labels';

// The caller's attributes (elevation, a class...) are bound before FrSkeleton's own props, so its
// own win
defineOptions({ name: 'FrSkeleton', inheritAttrs: false });

const labels = useFrLabels();

/** The VSkeletonLoader type each variant is drawn as */
const VUETIFY_TYPES: Record<FrSkeletonVariant, string> = {
  text: 'text',
  heading: 'heading',
  paragraph: 'paragraph',
  list: 'list-item',
  article: 'article',
};

// A placeholder in the shape of content still loading
const props = defineProps({
  /** The shape: a line of text, a heading, a paragraph, a list row, or a heading and paragraph */
  variant: {
    type: String as PropType<FrSkeletonVariant>,
    default: 'text',
    validator: (value: string) =>
      ['text', 'heading', 'paragraph', 'list', 'article'].includes(value),
  },
  /** How many of the shape to stack, such as a list's rows */
  rows: { type: Number, default: 1 },
  /** The widest it grows, in pixels or any CSS length, as FrImage's width; unset, it fills its row */
  width: { type: [Number, String], default: undefined },
  /** What is loading, for assistive technology, such as Loading approvals */
  label: { type: String, default: undefined },
});

const type = computed(() => {
  const base = VUETIFY_TYPES[props.variant];
  return props.rows > 1 ? `${base}@${props.rows}` : base;
});
</script>

<!--
  One VSkeletonLoader, always the skeleton: it is given no slot, so it never shows content of its
  own. A status named by the label, in place of Vuetify's alert named Loading...
-->
<template>
  <v-skeleton-loader
    v-bind="$attrs"
    class="fr-skeleton"
    :type="type"
    :max-width="props.width"
    role="status"
    :aria-label="props.label ?? labels.loading"
  />
</template>

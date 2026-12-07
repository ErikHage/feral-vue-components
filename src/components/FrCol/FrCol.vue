<script setup lang="ts">
import type { VNode } from 'vue';
import { VCol } from 'vuetify/components/VGrid';
import { GRID_SPAN } from './span';

// The caller's attributes are bound before the spans, so the spans win over them
defineOptions({ name: 'FrCol', inheritAttrs: false });

// A column of an FrRow: how many of the 12 grid columns it spans, from the smallest screens up, or
// auto to fit its content. Unset, columns share the row equally
const props = defineProps({
  /** The span on every screen, unless a larger screen's span is given */
  cols: GRID_SPAN,
  /** The span from 600px up */
  sm: GRID_SPAN,
  /** The span from 840px up */
  md: GRID_SPAN,
  /** The span from 1145px up */
  lg: GRID_SPAN,
  /** The span from 1545px up */
  xl: GRID_SPAN,
});

defineSlots<{
  /** The column's content */
  default?: () => VNode[];
}>();
</script>

<!--
  One VCol, marked fr-col. The caller's other attributes (class, id...) go on it first
-->
<template>
  <v-col
    v-bind="$attrs"
    class="fr-col"
    :cols="props.cols"
    :sm="props.sm"
    :md="props.md"
    :lg="props.lg"
    :xl="props.xl"
  >
    <slot />
  </v-col>
</template>

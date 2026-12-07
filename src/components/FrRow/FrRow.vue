<script setup lang="ts">
import type { VNode } from 'vue';
import { VRow } from 'vuetify/components/VGrid';
import { frRowProps } from './spacing';

// The caller's attributes are bound before the look, so the look wins over them
defineOptions({ name: 'FrRow', inheritAttrs: false });

// A row of the 12-column grid, holding FrCols spaced apart by the standard gap
const props = defineProps(frRowProps);

defineSlots<{
  /** The FrCols */
  default?: () => VNode[];
}>();
</script>

<!--
  One VRow, marked fr-row unless its spacing is none, when it has no gutters at all. Align and
  justify render Vuetify's utility classes, since VRow's own props for them are deprecated. The
  caller's other attributes go on the row first, so a density or no-gutters of theirs loses
-->
<template>
  <v-row
    v-bind="$attrs"
    :class="[
      { 'fr-row': props.spacing !== 'none' },
      props.align && `align-${props.align}`,
      props.justify && `justify-${props.justify}`,
    ]"
    :no-gutters="props.spacing === 'none'"
  >
    <slot />
  </v-row>
</template>

<!--
  The standard 12px gap (Vuetify's ga-3) between columns, between wrapped lines of columns, and
  between rows one after another, through the variables VRow's gap and margin read. Two classes, so
  it beats VRow's density rules in the same layer; a caller's utility classes still win
-->
<style>
@layer vuetify-components {
  .v-row.fr-row {
    --v-col-gap-x: 12px;
    --v-col-gap-y: 12px;
  }
}
</style>

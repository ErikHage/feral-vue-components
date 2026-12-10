<script setup lang="ts">
import type { PropType, VNode } from 'vue';
import type { FrInlineAlign, FrInlineGap, FrInlineJustify } from './types';

defineOptions({ name: 'FrInline' });

defineProps({
  /** 'small' for a 4px gap; unset, the standard 12px */
  gap: {
    type: String as PropType<FrInlineGap>,
    default: undefined,
    validator: (value: string) => ['small'].includes(value),
  },
  /** How the children sit in the row, vertically */
  align: {
    type: String as PropType<FrInlineAlign>,
    default: 'center',
    validator: (value: string) => ['start', 'center', 'end', 'baseline', 'stretch'].includes(value),
  },
  /** How the row's spare width is shared out; unset, the children sit at the start */
  justify: {
    type: String as PropType<FrInlineJustify>,
    default: undefined,
    validator: (value: string) =>
      ['start', 'center', 'end', 'space-between', 'space-around', 'space-evenly'].includes(value),
  },
  /** Let the children wrap onto more rows when they don't fit on one */
  wrap: { type: Boolean, default: false },
  /** The children share the spare width of each line, such as a wall of tiles */
  grow: { type: Boolean, default: false },
});

defineSlots<{
  /** The children, side by side */
  default?: () => VNode[];
}>();
</script>

<!--
  A flex row of the default slot's children, spaced apart by a gap. The caller's attributes fall
  through onto the root div; its classes merge with these
-->
<template>
  <div
    class="fr-inline"
    :class="[
      gap === 'small' ? 'ga-1' : 'ga-3',
      `align-${align}`,
      justify && `justify-${justify}`,
      { 'flex-wrap': wrap, 'fr-inline--grow': grow },
    ]"
  >
    <slot />
  </div>
</template>

<style>
/* In Vuetify's components layer, so a caller's utility classes (d-none ...) win */
@layer vuetify-components {
  .fr-inline {
    display: flex;
  }
}

/* Unlayered, so it beats a child's own flex, such as VCard's */

.fr-inline--grow > * {
  flex-grow: 1;
}
</style>

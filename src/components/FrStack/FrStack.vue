<script setup lang="ts">
import { computed, type PropType, type VNode } from 'vue';
import type { FrStackAlign, FrStackGap } from './types';

defineOptions({ name: 'FrStack' });

const props = defineProps({
  /** 'small' for a 4px gap; unset, the standard 12px */
  gap: {
    type: String as PropType<FrStackGap>,
    default: undefined,
    validator: (value: string) => ['small'].includes(value),
  },
  /** How the children sit across the stack, horizontally; unset, they stretch to its width */
  align: {
    type: String as PropType<FrStackAlign>,
    default: undefined,
    validator: (value: string) => ['start', 'center', 'end', 'baseline', 'stretch'].includes(value),
  },
  /** The last child takes the stack's spare height */
  growLast: { type: Boolean, default: false },
  /** Fill the parent's height; with grow-last, the last child shrinks and scrolls in what's left */
  fill: { type: Boolean, default: false },
  /** The widest the stack may be: a number of px, or any CSS width */
  maxWidth: { type: [Number, String], default: undefined },
});

defineSlots<{
  /** The children, one under the other */
  default?: () => VNode[];
}>();

const style = computed(() =>
  props.maxWidth === undefined
    ? undefined
    : { maxWidth: typeof props.maxWidth === 'number' ? `${props.maxWidth}px` : props.maxWidth },
);
</script>

<!--
  A flex column of the default slot's children, spaced apart by a gap. The caller's attributes
  fall through onto the root div; its classes and style merge with these
-->
<template>
  <div
    class="fr-stack"
    :class="[
      gap === 'small' ? 'ga-1' : 'ga-3',
      align && `align-${align}`,
      { 'fr-stack--grow-last': growLast, 'fr-stack--fill': fill },
    ]"
    :style="style"
  >
    <slot />
  </div>
</template>

<!--
  Not scoped: the children are the caller's elements, which scoped styles would not reach. In a
  filled stack the children keep their height (flex-shrink 0), except a growing last child, which
  may shrink below its content (min-height 0) so it can scroll inside the stack
-->
<style>
.fr-stack {
  display: flex;
  flex-direction: column;
}

.fr-stack--grow-last > :last-child {
  flex-grow: 1;
}

.fr-stack--fill {
  height: 100%;
  min-height: 0;
}

.fr-stack--fill > * {
  flex-shrink: 0;
  min-width: 0;
}

.fr-stack--fill.fr-stack--grow-last > :last-child {
  flex-shrink: 1;
  min-height: 0;
}
</style>

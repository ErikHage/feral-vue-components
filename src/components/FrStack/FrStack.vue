<script setup lang="ts">
import { computed, type PropType, type VNode } from 'vue';
import { cssLength } from '../../utils/css-length';
import type { FrStackAlign, FrStackGap } from './types';

defineOptions({ name: 'FrStack' });

// Lays its children out one under another, spaced apart by the standard gap
const props = defineProps({
  /** 'small' sets closely related items, such as a label over its value, 4px apart; unset, 12px */
  gap: {
    type: String as PropType<FrStackGap>,
    default: undefined,
    validator: (value: string) => ['small'].includes(value),
  },
  /** How the children sit across the stack, horizontally; unset, they stretch to its width */
  align: {
    type: String as PropType<FrStackAlign>,
    default: undefined,
    validator: (value: string) => ['start', 'center', 'end', 'stretch'].includes(value),
  },
  /** The last child takes the spare height, such as the final card of a column reaching its foot */
  growLast: { type: Boolean, default: false },
  /**
   * As tall as what holds it and no taller, such as a docked column: with grow-last the last
   * child takes what the others leave, scrolling within it, rather than stretching the stack
   */
  fill: { type: Boolean, default: false },
  /**
   * With fill, the last child keeps to its own height but gives up what the others leave it no
   * room for, scrolling within it, such as a long example under its picker
   */
  shrinkLast: { type: Boolean, default: false },
  /**
   * No wider than this, in pixels or any CSS length, keeping to the start rather than centring
   * as FrContainer does
   */
  maxWidth: { type: [Number, String], default: undefined },
  /**
   * At least this tall, in pixels or any CSS length, such as results that should not let the
   * page shrink under the viewer while they narrow them
   */
  minHeight: { type: [Number, String], default: undefined },
});

defineSlots<{
  /** The children, one under the other */
  default?: () => VNode[];
}>();

const style = computed(() =>
  props.maxWidth === undefined && props.minHeight === undefined
    ? undefined
    : {
        maxWidth: props.maxWidth === undefined ? undefined : cssLength(props.maxWidth),
        minHeight: props.minHeight === undefined ? undefined : cssLength(props.minHeight),
      },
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
      {
        'fr-stack--grow-last': growLast,
        'fr-stack--fill': fill,
        'fr-stack--shrink-last': shrinkLast,
      },
    ]"
    :style="style"
  >
    <slot />
  </div>
</template>

<!--
  Not scoped: the children are the caller's elements, which scoped styles would not reach. In a
  filled stack the children keep their height (flex-shrink 0), except a growing or shrinking last
  child, which may shrink below its content (min-height 0) so it can scroll inside the stack. Not
  Vuetify's d-flex, so v-show's display: none still hides it
-->
<style>
/* In Vuetify's components layer, so a caller's utility classes win */
@layer vuetify-components {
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

  .fr-stack--fill.fr-stack--grow-last > :last-child,
  .fr-stack--fill.fr-stack--shrink-last > :last-child {
    flex-shrink: 1;
    min-height: 0;
  }
}
</style>

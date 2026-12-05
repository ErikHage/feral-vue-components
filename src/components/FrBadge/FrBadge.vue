<script setup lang="ts">
import { computed, type PropType, type VNode } from 'vue';
import { VBadge } from 'vuetify/components/VBadge';
import { isColor, vuetifyColor } from '../../utils/colors';
import type { FrBadgeColor } from './types';

// The caller's attributes (location, id...) are bound before FrBadge's own, so its own win
defineOptions({ name: 'FrBadge', inheritAttrs: false });

// A count or dot on the corner of what it wraps, or on its own when it wraps nothing
const props = defineProps({
  /** A count or short text; 0, null or '' hide the badge unless it is a dot */
  content: { type: [Number, String], default: undefined },
  /** Counts above this show as max+, such as 99+ */
  max: { type: Number, default: undefined },
  /** A plain dot rather than content */
  dot: { type: Boolean, default: false },
  color: {
    type: String as PropType<FrBadgeColor>,
    default: 'danger',
    validator: (value: string) => isColor(value),
  },
  /** Hides it whatever its content */
  hidden: { type: Boolean, default: false },
  /** Pulses gently, for something that wants attention now */
  pulse: { type: Boolean, default: false },
  /** What it counts, for assistive tech, such as 3 unread; the content alone otherwise */
  label: { type: String, default: undefined },
});

defineSlots<{
  /** What the badge sits on: an icon, an avatar, a button */
  default?: () => VNode[];
}>();

/**
 * The content as shown, with a count above max as max+. Worked out here rather than by VBadge's
 * own max, because the label read out must say the same
 */
const shownContent = computed(() =>
  props.max !== undefined && typeof props.content === 'number' && props.content > props.max
    ? `${props.max}+`
    : props.content,
);

const shown = computed(
  () =>
    !props.hidden &&
    (props.dot || (props.content !== 0 && props.content != null && props.content !== '')),
);
</script>

<!--
  One VBadge. Wrapping nothing, it sits inline, as a count beside a label does
-->
<template>
  <v-badge
    v-bind="$attrs"
    class="fr-badge"
    :class="{ 'fr-badge--pulse': props.pulse }"
    :model-value="shown"
    :content="props.dot ? undefined : shownContent"
    :dot="props.dot"
    :color="vuetifyColor(props.color)"
    :inline="!$slots.default"
    :label="props.label ?? (shownContent == null ? undefined : String(shownContent))"
  >
    <slot />
  </v-badge>
</template>

<style>
@media (prefers-reduced-motion: no-preference) {
  .fr-badge--pulse .v-badge__badge {
    animation: fr-badge-pulse 1.5s ease-in-out infinite;
  }
}

@keyframes fr-badge-pulse {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.5;
  }
}
</style>

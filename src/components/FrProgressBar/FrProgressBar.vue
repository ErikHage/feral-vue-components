<script setup lang="ts">
import { computed, type PropType, type VNode } from 'vue';
import { VProgressLinear } from 'vuetify/components/VProgressLinear';
import { isColor, vuetifyColor } from '../../utils/colors';
import type { FrProgressBarColor, FrProgressBarPinned, FrProgressBarSegment } from './types';

// The caller's attributes (an id, a class...) are bound before FrProgressBar's own props, so its
// own win
defineOptions({ name: 'FrProgressBar', inheritAttrs: false });

// How far along something is, from 0 to 100, or that it is under way with indeterminate
const props = defineProps({
  /** How far along, from 0 to 100 */
  value: { type: Number, default: 0 },
  /**
   * Parts of one whole side by side, such as the phases of a run, each as wide as its share of
   * the total, in place of value. A part with no value is left out
   */
  segments: { type: Array as PropType<FrProgressBarSegment[]>, default: undefined },
  /** Under way, with no value to show */
  indeterminate: { type: Boolean, default: false },
  /**
   * Names the bar for assistive technology, such as Upload progress. Segments are named by
   * their labels and shares unless it is given
   */
  label: { type: String, default: undefined },
  /** A tone, a hue, or contrast for a bar on a coloured surface: it takes the text's colour */
  color: {
    type: String as PropType<FrProgressBarColor>,
    default: 'primary',
    validator: (value: string) => isColor(value) || value === 'contrast',
  },
  /** In pixels; 4 unset */
  height: {
    type: [Number, String] as PropType<number | `${number}`>,
    default: undefined,
    validator: (value: number | string) => typeof value === 'number' || /^\d+$/.test(value),
  },
  /** Lies along the top or bottom edge of the nearest positioned container */
  pinned: {
    type: String as PropType<FrProgressBarPinned>,
    default: undefined,
    validator: (value: string) => ['top', 'bottom'].includes(value),
  },
});

defineSlots<{
  /** Text over the bar, on a pill of the page's surface, such as 40%. Give it a height to fit */
  default?: () => VNode[];
}>();

// Read only while there are segments, which is when they are shown
const shownSegments = computed(() =>
  (props.segments as FrProgressBarSegment[]).filter((segment) => segment.value > 0),
);

// Each part's label and share of the whole, such as Build 60%, Test 40%
const segmentsSummary = computed(() => {
  const total = shownSegments.value.reduce((sum, segment) => sum + segment.value, 0);
  return shownSegments.value
    .map((segment) => `${segment.label ?? ''} ${Math.round((segment.value / total) * 100)}%`.trim())
    .join(', ');
});

const pixels = computed(() => Number(props.height ?? 4));

// A neutral part, or one with no colour, takes the surface's variant rather than no colour at all
function segmentClass(segment: FrProgressBarSegment): string {
  const color = vuetifyColor(segment.color);
  return `bg-${color ?? 'surface-variant'}`;
}

// contrast, and neutral, leave Vuetify's colour unset, so the bar is drawn in the text's colour
const barColor = computed(() =>
  props.color === 'contrast' ? undefined : vuetifyColor(props.color),
);
</script>

<!--
  Segments are a row of coloured divs, one per part, as round at the ends as the bar is tall.
  Otherwise one VProgressLinear, rounded unless pinned to an edge; the slot is passed on only
  when given, as VProgressLinear draws a content layer for any slot it is handed
-->
<template>
  <div
    v-if="props.segments"
    v-bind="$attrs"
    class="fr-progress-bar fr-progress-bar--segments"
    :style="{ height: `${pixels}px`, borderRadius: `${pixels / 2}px` }"
    role="img"
    :aria-label="props.label ?? segmentsSummary"
  >
    <div
      v-for="(segment, index) in shownSegments"
      :key="index"
      :class="segmentClass(segment)"
      :style="{ flexGrow: segment.value }"
      :title="segment.label"
    />
  </div>
  <v-progress-linear
    v-else
    v-bind="$attrs"
    class="fr-progress-bar"
    :model-value="props.value"
    :indeterminate="props.indeterminate"
    :color="barColor"
    :height="pixels"
    :rounded="!props.pinned"
    :absolute="Boolean(props.pinned)"
    :location="props.pinned"
    :aria-label="props.label"
  >
    <template v-if="$slots.default" #default>
      <span class="fr-progress-bar__label"><slot /></span>
    </template>
  </v-progress-linear>
</template>

<style src="../../styles/tokens.css"></style>
<style>
/* In Vuetify's components layer, so a caller's utility classes win */
@layer vuetify-components {
  .fr-progress-bar--segments {
    display: flex;
    overflow: hidden;
  }

  /* A sliver stays visible however small its share */
  .fr-progress-bar--segments > * {
    min-width: 4px;
  }

  /* A label sits on a pill of the page's surface, so it reads over the filled and empty parts alike */
  .fr-progress-bar__label {
    padding: 0 8px;
    border-radius: var(--fr-radius-pill);
    background: rgb(var(--v-theme-surface));
    color: rgb(var(--v-theme-on-surface));
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1.25;
  }
}
</style>

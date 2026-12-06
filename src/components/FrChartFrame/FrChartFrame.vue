<script setup lang="ts">
import { useId, type VNode } from 'vue';

defineOptions({ name: 'FrChartFrame' });

// Holds a chart that fills its parent, such as Chart.js with maintainAspectRatio off, at a fixed
// height
const props = defineProps({
  /** The chart's height in pixels; it is as wide as what holds it */
  height: { type: Number, required: true },
  /**
   * What the chart shows, as text for those who cannot see it, such as Latency over the last
   * hour, p99 under 2ms. Given, the frame is an image named by it
   */
  label: { type: String, default: undefined },
});

const slots = defineSlots<{
  /** The chart, filling the frame */
  default?: () => VNode[];
  /** The figures behind the chart, such as a small table: hidden, read out after its label */
  summary?: () => VNode[];
}>();

const summaryId = useId();
</script>

<!--
  A full-width div at the given height, positioned so a chart can fill it. With a label it is an
  image to assistive technology, described by the summary, which is only for screen readers. The
  caller's attributes fall through onto the div
-->
<template>
  <div
    class="fr-chart-frame"
    :style="{ height: `${props.height}px` }"
    :role="props.label ? 'img' : undefined"
    :aria-label="props.label"
    :aria-describedby="slots.summary ? summaryId : undefined"
  >
    <slot />
    <div v-if="slots.summary" :id="summaryId" class="d-sr-only">
      <slot name="summary" />
    </div>
  </div>
</template>

<style>
@layer vuetify-components {
  .fr-chart-frame {
    position: relative;
    width: 100%;
  }
}
</style>

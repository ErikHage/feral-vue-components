<script setup lang="ts">
import { computed, type VNode } from 'vue';
import { cssLength } from '../../utils/css-length';

defineOptions({ name: 'FrScrollArea' });

// Scrolls its content within it: across when wider, such as a chart drawn at a fixed width, and
// down past its height or max-height
const props = defineProps({
  /** The most it grows to, in pixels or any CSS length such as 70vh, its content scrolling beyond */
  maxHeight: { type: [Number, String], default: undefined },
  /** Its height whatever it holds, such as a conversation filling the window above its question field */
  height: { type: [Number, String], default: undefined },
  /** Names the area and puts it in the tab order, so it can be scrolled by keyboard, such as Payload */
  label: { type: String, default: undefined },
});

defineSlots<{
  /** What scrolls */
  default?: () => VNode[];
}>();

const style = computed(() => ({
  height: props.height === undefined ? undefined : cssLength(props.height),
  maxHeight: props.maxHeight === undefined ? undefined : cssLength(props.maxHeight),
}));

// A named area is a region in the tab order, so a keyboard can reach it and scroll it
const named = computed(() =>
  props.label ? { role: 'region', 'aria-label': props.label, tabindex: '0' } : {},
);
</script>

<template>
  <div class="fr-scroll-area" :style="style" v-bind="named">
    <slot />
  </div>
</template>

<style>
/* In Vuetify's components layer, so a caller's utility classes win */
@layer vuetify-components {
  .fr-scroll-area {
    overflow: auto;
  }
}
</style>

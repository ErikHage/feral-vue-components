<script setup lang="ts">
import { computed, type VNode } from 'vue';
import { VContainer } from 'vuetify/components/VGrid';

// The caller's attributes are bound before the look, so the look wins over them
defineOptions({ name: 'FrContainer', inheritAttrs: false });

// Holds a page's content, across the full width, at a readable width, or filling the window
const props = defineProps({
  /** Spans the full width; false stops at Vuetify's width for the screen (1000px from 1145px) */
  fluid: { type: Boolean, default: true },
  /** Centres the content at no wider than this, in pixels or any CSS length, such as a form */
  maxWidth: { type: [Number, String], default: undefined },
  /** At least as tall as the window below the app bar, its content centred down it */
  fillHeight: { type: Boolean, default: false },
});

defineSlots<{
  /** The content */
  default?: () => VNode[];
}>();

const style = computed(() => ({
  ...(props.maxWidth === undefined ? {} : { maxWidth: cssLength(props.maxWidth) }),
  // VMain sets the layout variables to the app bar's and footer's heights; outside one they are 0
  ...(props.fillHeight
    ? { minHeight: 'calc(100dvh - var(--v-layout-top, 0px) - var(--v-layout-bottom, 0px))' }
    : {}),
}));

function cssLength(value: number | string): string {
  return typeof value === 'number' ? `${value}px` : value;
}
</script>

<!--
  One VContainer, marked fr-container. With a max-width it is fluid up to that width, so
  Vuetify's own widths never cap it first; VContainer centres it. Filling the height, it is a
  column whose content is centred down it. The caller's other attributes go on it first
-->
<template>
  <v-container
    v-bind="$attrs"
    class="fr-container"
    :class="{ 'd-flex flex-column justify-center': props.fillHeight }"
    :fluid="props.fluid || props.maxWidth !== undefined"
    :style="style"
  >
    <slot />
  </v-container>
</template>

<script setup lang="ts">
import type { PropType, VNode } from 'vue';
import type { FrDisplayScaleSize } from './types';

defineOptions({ name: 'FrDisplayScale' });

// Shows everything inside it larger, for a screen read from across a room such as a wallboard:
// the type scale, icons and progress bars grow with the window's width
const props = defineProps({
  /** How much larger: only large so far */
  size: {
    type: String as PropType<FrDisplayScaleSize>,
    default: 'large',
    validator: (value: string) => ['large'].includes(value),
  },
});

defineSlots<{
  /** What it shows larger: a page, a grid of cards */
  default?: () => VNode[];
}>();
</script>

<!--
  A div whose CSS resizes what it holds. The caller's attributes fall through onto it
-->
<template>
  <div class="fr-display-scale" :class="`fr-display-scale--${props.size}`">
    <slot />
  </div>
</template>

<!--
  Unlayered, so these beat Vuetify's type classes and icon sizes, which sit in its layers, with no
  !important. Vuetify's type classes and card titles are in rem, so each is resized here; FrText's h1 to h4 are in
  em and grow with the font size on the root. A progress bar sets its height inline, so only that
  rule needs !important
-->
<style>
.fr-display-scale--large {
  font-size: clamp(1.1rem, 1.1vw, 1.6rem);
}

/* A card's title and subtitle are sized by VCard in rem, as title-large and body-medium are. They
   come before the type classes, so a small card title (text-title-medium) takes that size */
.fr-display-scale--large .v-card-title {
  font-size: 2.25rem;
}

.fr-display-scale--large .v-card-subtitle {
  font-size: 1.25rem;
}

.fr-display-scale--large :is(.text-body-small, .text-label-small) {
  font-size: 0.95rem;
}

.fr-display-scale--large .text-body-medium {
  font-size: 1.25rem;
  line-height: 1.35;
}

.fr-display-scale--large .text-body-large {
  font-size: 1.4rem;
}

.fr-display-scale--large .text-title-small {
  font-size: 1.5rem;
}

.fr-display-scale--large .text-title-medium {
  font-size: 1.75rem;
}

.fr-display-scale--large .text-title-large {
  font-size: 2.25rem;
}

.fr-display-scale--large .text-headline-small {
  font-size: 2.5rem;
}

.fr-display-scale--large .v-icon {
  font-size: 1.75rem;
}

/* Only bars on show: a card keeps an idle loading bar, which must stay flat */
.fr-display-scale--large .v-progress-linear--active {
  height: 8px !important;
}
</style>

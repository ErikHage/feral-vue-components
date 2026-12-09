<script setup lang="ts">
import { computed, type PropType, type VNode } from 'vue';
import { VSheet } from 'vuetify/components/VSheet';
import { isColor, vuetifyColor } from '../../utils/colors';
import type { FrSurfacePadding, FrSurfacePinned } from './types';

// The caller's attributes are bound before the look, so the look wins over them
defineOptions({ name: 'FrSurface', inheritAttrs: false });

// A plain background for a region of the page, with standard padding. Surfaces stacked one after
// another space themselves apart
const props = defineProps({
  /** Its background: a tone or a hue */
  color: { type: String, default: undefined, validator: isColor },
  /** The space between its edge and its content */
  padding: {
    type: String as PropType<FrSurfacePadding>,
    default: 'medium',
    validator: (value: string) => ['none', 'small', 'medium', 'large'].includes(value),
  },
  /** No background of its own, just the padding, such as to inset a card from a drawer's edges */
  transparent: { type: Boolean, default: false },
  /** A thin border */
  bordered: { type: Boolean, default: false },
  /** A shadow, lifting it off the page */
  raised: { type: Boolean, default: false },
  /** A deep shadow, for something that floats over the page, such as a save bar */
  floating: { type: Boolean, default: false },
  /**
   * Stays at the bottom of the window while what holds it is on screen, coming to rest after the
   * content before it, such as a save bar at the end of a form
   */
  pinned: {
    type: String as PropType<FrSurfacePinned>,
    default: undefined,
    validator: (value: string) => ['bottom'].includes(value),
  },
  /** Makes it a landmark of this name, such as Filters, for screen reader users to jump to */
  label: { type: String, default: undefined },
  /** A coloured edge down its start side, such as marking a block of failures: a tone or a hue */
  accent: { type: String, default: undefined, validator: isColor },
});

defineSlots<{
  /** The content, inset by `padding` */
  default?: () => VNode[];
}>();

const PADDINGS = { none: undefined, small: 'pa-4', medium: 'pa-6', large: 'pa-8' };

const accentColor = computed(() => vuetifyColor(props.accent));

// Only set when labelled, so a caller's own role or aria-label is not wiped by an undefined
const landmark = computed(() => (props.label ? { role: 'region', 'aria-label': props.label } : {}));
</script>

<!--
  One VSheet, rounded lg. The caller's other attributes (height, id...) go on it first, so its own
  look wins. The accent is a stripe down the start edge, as on FrCard
-->
<template>
  <v-sheet
    v-bind="{ ...$attrs, ...landmark }"
    class="fr-surface"
    :class="[
      PADDINGS[props.padding],
      {
        'fr-surface--accented': accentColor,
        'fr-surface--pinned-bottom': props.pinned === 'bottom',
      },
    ]"
    :color="props.transparent ? 'transparent' : vuetifyColor(props.color)"
    :elevation="props.floating ? 12 : props.raised ? 2 : undefined"
    :border="props.bordered || undefined"
    rounded="lg"
  >
    <span v-if="accentColor" class="fr-surface__accent" :class="`text-${accentColor}`" />
    <slot />
  </v-sheet>
</template>

<style>
/*
  In Vuetify's components layer, so the caller's margin classes (mt-4 ...) win over the 12px.
  A flex container, FrStack, FrInline or FrGrid spaces its own children, with a gap
*/
@layer vuetify-components {
  .fr-surface + .fr-surface {
    margin-top: 12px;
  }

  .d-flex > .fr-surface + .fr-surface,
  .fr-stack > .fr-surface + .fr-surface,
  .fr-inline > .fr-surface + .fr-surface,
  .fr-grid > .fr-surface + .fr-surface {
    margin-top: 0;
  }
}

.fr-surface--accented {
  position: relative;
}

/* A stripe down the start edge, in the accent's colour, rounded with the surface's corners */
.fr-surface__accent {
  position: absolute;
  inset-block: 0;
  inset-inline-start: 0;
  width: 4px;
  background: currentColor;
  border-start-start-radius: inherit;
  border-end-start-radius: inherit;
  pointer-events: none;
}

/*
  Sticky, not fixed: it keeps the page's width (clear of a navigation drawer), sits below menus
  and dialogs, and comes to rest after the content, so nothing hides behind it
*/
.fr-surface--pinned-bottom {
  position: sticky;
  bottom: 0;
  z-index: 4;
}
</style>

<script setup lang="ts">
import type { PropType } from 'vue';
import { VBtn } from 'vuetify/components/VBtn';
import { VFabTransition } from 'vuetify/components/transitions';
import { isColor, vuetifyColor } from '../../utils/colors';
import type { FrFabColor, FrFabLocation } from './types';

// The caller's attributes (id, @click...) land on the button, bound before the look, so the look
// wins over them
defineOptions({ name: 'FrFab', inheritAttrs: false });

// A floating action button, fixed in a corner of the window above the page, clear of the app bar
// and the navigation drawer
const props = defineProps({
  /** An mdi icon */
  icon: { type: String, required: true },
  /** What the button does: its accessible name, and its text when extended */
  label: { type: String, required: true },
  /** Shows the label beside the icon */
  extended: { type: Boolean, default: false },
  color: {
    type: String as PropType<FrFabColor>,
    default: 'primary',
    validator: (value: string) => isColor(value),
  },
  location: {
    type: String as PropType<FrFabLocation>,
    default: 'bottom-end',
    validator: (value: string) =>
      ['bottom-end', 'bottom-start', 'top-end', 'top-start'].includes(value),
  },
});

/** Whether the button shows; it scales in and out as this changes */
const shown = defineModel<boolean>({ default: true });

defineSlots<Record<never, never>>();
</script>

<!--
  A VBtn rather than Vuetify's VFab, whose attributes land on a wrapper around its button: an id,
  an aria-label or a click handler must reach the button itself
-->
<template>
  <v-fab-transition>
    <v-btn
      v-if="shown"
      v-bind="$attrs"
      class="fr-fab"
      :class="`fr-fab--${props.location}`"
      :color="vuetifyColor(props.color)"
      :icon="props.extended ? undefined : props.icon"
      :prepend-icon="props.extended ? props.icon : undefined"
      :text="props.extended ? props.label : undefined"
      :aria-label="props.extended ? undefined : props.label"
      size="large"
      variant="elevated"
      :elevation="8"
      rounded="lg"
    />
  </v-fab-transition>
</template>

<!--
  The --v-layout-* offsets are the space the app's bars and drawers take, which the v-main the
  page sits in sets; outside one, the button sits in the window's corner. z-index 999 keeps it
  under the app's bars, drawers and scrims (1000 and up), as the page's own content is
-->
<style src="../../styles/tokens.css"></style>
<style>
.fr-fab {
  position: fixed;
  z-index: var(--fr-z-fab);
}

.fr-fab--bottom-end {
  bottom: calc(var(--v-layout-bottom, 0px) + 24px);
  right: calc(var(--v-layout-right, 0px) + 24px);
}

.fr-fab--bottom-start {
  bottom: calc(var(--v-layout-bottom, 0px) + 24px);
  left: calc(var(--v-layout-left, 0px) + 24px);
}

.fr-fab--top-end {
  top: calc(var(--v-layout-top, 0px) + 24px);
  right: calc(var(--v-layout-right, 0px) + 24px);
}

.fr-fab--top-start {
  top: calc(var(--v-layout-top, 0px) + 24px);
  left: calc(var(--v-layout-left, 0px) + 24px);
}
</style>

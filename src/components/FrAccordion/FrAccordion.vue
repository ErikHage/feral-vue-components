<script setup lang="ts">
import type { PropType, VNode } from 'vue';
import { computed } from 'vue';
import { VExpansionPanels } from 'vuetify/components/VExpansionPanel';
import type { FrAccordionDensity, FrAccordionSize } from './types';

// The caller's attributes are bound before the look, so the look wins over them
defineOptions({ name: 'FrAccordion', inheritAttrs: false });

// FrAccordionPanels that each open to show their content. Opening one closes the others, unless
// multiple
const props = defineProps({
  /** Several panels open at once; v-model is then an array of their values */
  multiple: { type: Boolean, default: false },
  /**
   * 'small' suits long lists of panels: shorter titles that keep their height when opened.
   * Unset, Vuetify's own rows
   */
  size: {
    type: String as PropType<FrAccordionSize>,
    default: undefined,
    validator: (value: string) => ['small'].includes(value),
  },
  /** Deprecated, kept until 2.0: 'compact' is size="small" */
  density: {
    type: String as PropType<FrAccordionDensity>,
    default: undefined,
    validator: (value: string) => ['compact'].includes(value),
  },
});

/**
 * The open panel's value, or with multiple an array of them. Without v-model, the accordion keeps
 * its own; set it to null (or []) to close every panel
 */
const model = defineModel<unknown>();

const small = computed(() => props.size === 'small' || props.density === 'compact');

defineSlots<{
  /** The FrAccordionPanels */
  default?: () => VNode[];
}>();
</script>

<!--
  One VExpansionPanels in FrCard's look: flat, rounded, its panels apart when opened. The
  caller's other attributes (id, class...) are bound onto it first
-->
<template>
  <v-expansion-panels
    v-bind="$attrs"
    v-model="model"
    class="fr-accordion"
    :class="{ 'fr-accordion--compact': small }"
    :multiple="multiple"
    :static="small"
    variant="default"
    flat
    rounded="lg"
  >
    <slot />
  </v-expansion-panels>
</template>

<style>
.fr-accordion--compact .v-expansion-panel-title {
  min-height: 40px;
  padding: 4px 16px;
}

.fr-accordion--compact .v-expansion-panel-text__wrapper {
  padding: 4px 16px 12px;
}

.fr-accordion--compact .v-expansion-panel--active:not(:first-child),
.fr-accordion--compact .v-expansion-panel--active + .v-expansion-panel {
  margin-top: 4px;
}
</style>

<script setup lang="ts">
import type { VNode } from 'vue';
import { VDivider } from 'vuetify/components/VDivider';

// The caller's attributes (a margin class, an id...) are bound before the look, so the look wins
defineOptions({ name: 'FrDivider', inheritAttrs: false });

// A thin line between sections, across by default or upright with vertical
const props = defineProps({
  /** An upright line, such as between buttons in a row */
  vertical: { type: Boolean, default: false },
});

defineSlots<{
  /** A label in the middle of the line, such as a section's name or "or" */
  default?: () => VNode[];
}>();
</script>

<!--
  One VDivider in Vuetify's own look: VDivider's inset, thickness, color, variant, opacity and
  length from the caller are overridden. With a label, VDivider renders a wrapper around two
  lines and the label, and puts its class prop on each line, so FrDivider wraps it in a div of
  its own for the caller's class and attributes to land on. Without one, the slot is not passed
  on at all, as any slot turns VDivider into a split line
-->
<template>
  <div v-if="$slots.default" v-bind="$attrs" class="fr-divider">
    <v-divider :vertical="props.vertical">
      <span class="fr-divider__label text-body-small text-medium-emphasis"><slot /></span>
    </v-divider>
  </div>
  <v-divider
    v-else
    v-bind="$attrs"
    class="fr-divider"
    :vertical="props.vertical"
    :inset="false"
    :thickness="undefined"
    :color="undefined"
    variant="solid"
    :opacity="undefined"
    :length="undefined"
  />
</template>

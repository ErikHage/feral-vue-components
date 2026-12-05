<script setup lang="ts">
import {
  VExpansionPanel,
  VExpansionPanelText,
  VExpansionPanelTitle,
} from 'vuetify/components/VExpansionPanel';
import type { FrAccordionPanelSlots } from './types';

defineOptions({ name: 'FrAccordionPanel' });

// One panel of an FrAccordion: a title row that opens and closes it, over its content
const props = defineProps({
  title: { type: String, default: undefined },
  /** The body's text; use the default slot for richer content */
  text: { type: String, default: undefined },
  /**
   * What the FrAccordion's v-model holds while this panel is open; without one, the panel goes
   * by its position
   */
  value: { type: null, default: undefined },
  disabled: { type: Boolean, default: false },
  /** The panel's id; its title row gets `<id>-header` */
  id: { type: String, default: undefined },
});

defineSlots<FrAccordionPanelSlots>();
</script>

<!--
  Every other attribute falls through onto VExpansionPanel, which hands the title's and text's
  own props (expand-icon, hide-actions, eager...) down to the two children itself
-->
<template>
  <v-expansion-panel
    :id="props.id"
    class="fr-accordion-panel"
    :value="props.value"
    :disabled="props.disabled"
  >
    <v-expansion-panel-title :id="props.id ? `${props.id}-header` : undefined">
      <template #default="{ expanded }">
        <span class="fr-accordion-panel__title">
          <slot name="title" :expanded="expanded">{{ props.title }}</slot>
        </span>
      </template>
    </v-expansion-panel-title>
    <v-expansion-panel-text>
      <slot>{{ props.text }}</slot>
    </v-expansion-panel-text>
  </v-expansion-panel>
</template>

<style>
/* The title takes the row up to the open/close icon, so a title laid out in columns spans it */
.fr-accordion-panel__title {
  flex: 1 1 auto;
  min-width: 0;
}
</style>

<script setup lang="ts">
import { computed, type PropType, useAttrs } from 'vue';
import { VIcon } from 'vuetify/components/VIcon';
import { isColor, vuetifyColor } from '../../utils/colors';
import type { FrIconColor, FrIconSize } from './types';

// The caller's attributes (a class, an id...) are bound before FrIcon's own props, so its own win
defineOptions({ name: 'FrIcon', inheritAttrs: false });

const props = defineProps({
  /** An mdi icon name, such as mdi-pencil, or a Vuetify alias such as $close */
  icon: { type: String, required: true },
  /** x-small, small, large, x-large, or a size in pixels; unset, sized by the text around it */
  size: {
    type: [String, Number] as PropType<FrIconSize>,
    default: undefined,
    validator: (value: string | number) =>
      typeof value === 'number' ||
      /^\d+$/.test(value) ||
      ['x-small', 'small', 'large', 'x-large'].includes(value),
  },
  /** A tone, a hue, contrast for an icon on a coloured surface, or a colour the app registered */
  color: {
    type: String as PropType<FrIconColor>,
    default: undefined,
    validator: (value: string) => isColor(value) || value === 'contrast',
  },
  /** Space after the icon, as before text */
  start: { type: Boolean, default: false },
  /** Space before the icon, as after text */
  end: { type: Boolean, default: false },
  /**
   * What the icon means, where it says something the text around it does not, such as a status.
   * Without it the icon is decoration, hidden from assistive tech
   */
  label: { type: String, default: undefined },
});

const attrs = useAttrs();

// The caller's attributes, then a label's: those are added only when there is a label, so a
// caller's own aria-label still reaches VIcon
const boundAttrs = computed(() =>
  props.label
    ? { ...attrs, role: 'img', 'aria-label': props.label, 'aria-hidden': 'false' }
    : attrs,
);
</script>

<!--
  One VIcon, named by its icon prop: a slot's text is not passed on. With a label it is an image
  named by it; without one, VIcon hides it from assistive tech
-->
<template>
  <v-icon
    v-bind="boundAttrs"
    class="fr-icon"
    :icon="props.icon"
    :size="props.size"
    :color="vuetifyColor(props.color)"
    :start="props.start"
    :end="props.end"
  />
</template>

<style src="../../styles/hues.css"></style>

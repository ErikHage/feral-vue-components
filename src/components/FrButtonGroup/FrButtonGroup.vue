<script setup lang="ts">
import type { PropType, VNode } from 'vue';
import { VBtnGroup } from 'vuetify/components/VBtnGroup';
import { FrBtnContextProvider } from '../FrBtn/context';

// The caller's attributes are bound before the look, so the look wins over them
defineOptions({ name: 'FrButtonGroup', inheritAttrs: false });

// Related buttons joined into one bar, such as a session's Reset, Disconnect and Suspend; each
// button keeps its own props
const props = defineProps({
  /** What the buttons act on, for assistive technology, such as FIX session actions */
  label: { type: String, required: true },
  /** Fills its row, its buttons sharing the width evenly, such as a ticket's Sell and Buy */
  fullWidth: { type: Boolean, default: false },
  /** large: as tall as a large button. Unset, as tall as a standard one */
  size: {
    type: String as PropType<'large'>,
    default: undefined,
    validator: (value: string) => ['large'].includes(value),
  },
});

defineSlots<{
  /** The FrBtns, joined with a divider between each */
  default?: () => VNode[];
}>();
</script>

<!--
  One VBtnGroup, rounded lg as FrBtn is, its buttons flat and square so the group's own corners
  round its ends. Compact, so it is as tall as a lone FrBtn beside it (36px); large, the default
  density, pinned to a large FrBtn's 44px rather than VBtnGroup's 48. The caller's other
  attributes go on the group first
-->
<template>
  <v-btn-group
    v-bind="$attrs"
    class="fr-button-group"
    :class="{
      'fr-button-group--full': props.fullWidth,
      'fr-button-group--large': props.size === 'large',
    }"
    role="group"
    :aria-label="props.label"
    :density="props.size === 'large' ? 'default' : 'compact'"
    divided
    rounded="lg"
  >
    <fr-btn-context-provider flat square>
      <slot />
    </fr-btn-context-provider>
  </v-btn-group>
</template>

<style>
.fr-button-group.fr-button-group--large {
  height: 44px;
}

/* In Vuetify's components layer, so a caller's utility classes (d-none ...) win */
@layer vuetify-components {
  .fr-button-group.fr-button-group--full {
    display: flex;
    width: 100%;
  }
}

.fr-button-group--full > .v-btn {
  flex: 1 1 0;
}
</style>

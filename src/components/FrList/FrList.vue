<script setup lang="ts">
import type { PropType, VNode } from 'vue';
import { VList } from 'vuetify/components/VList';

// The caller's attributes (aria-label, v-model:selected, an id...) are bound before the look, so the look wins
defineOptions({ name: 'FrList', inheritAttrs: false });

// A column of FrListItems, compact, with FrListHeaders between groups
const props = defineProps({
  /** none drops the space above the first row and below the last, so the rows run to the edges */
  padding: {
    type: String as PropType<'none'>,
    default: undefined,
    validator: (value: string) => ['none'].includes(value),
  },
  /** Rounded rows inset from the sides, as a navigation drawer's or a menu's are */
  nav: { type: Boolean, default: false },
});

defineSlots<{
  /** The rows: FrListItem, FrListHeader, FrDivider */
  default?: () => VNode[];
}>();
</script>

<!--
  The rows are only ever written in the default slot: a caller's `items` is replaced by none, so
  VList builds no rows of its own
-->
<template>
  <v-list
    v-bind="$attrs"
    class="fr-list"
    :class="{ 'py-0': props.padding === 'none' }"
    density="compact"
    :nav="props.nav"
    :items="[]"
  >
    <template v-if="$slots.default" #default>
      <slot />
    </template>
  </v-list>
</template>

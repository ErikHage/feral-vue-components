<script setup lang="ts">
import type { PropType, VNode } from 'vue';
import { VListSubheader } from 'vuetify/components/VList';

// The caller's attributes (a margin class, an id...) are bound before the look, so the look wins
defineOptions({ name: 'FrListHeader', inheritAttrs: false });

// A heading between groups of FrListItems
const props = defineProps({
  title: { type: String, default: undefined },
  /** Makes it a heading at this level (2-6), such as for groups a screen reader user jumps between */
  headingLevel: {
    type: Number as PropType<2 | 3 | 4 | 5 | 6>,
    default: undefined,
    validator: (value: number) => value >= 2 && value <= 6,
  },
});

defineSlots<{
  /** The heading's text, in place of `title` */
  default?: () => VNode[];
}>();
</script>

<!--
  The slot is passed on only when given: VListSubheader shows its title only without one, so an
  always-present slot would blank every header given a title
-->
<template>
  <v-list-subheader
    v-bind="$attrs"
    class="fr-list-header"
    :title="props.title"
    :tag="props.headingLevel ? `h${props.headingLevel}` : 'div'"
  >
    <template v-if="$slots.default" #default>
      <slot />
    </template>
  </v-list-subheader>
</template>

<!--
  No margin with heading-level: Vuetify 4 leaves the browser's on an h2 to h6. In Vuetify's
  components layer, so the caller's margin classes still win
-->
<style>
@layer vuetify-components {
  .fr-list-header {
    margin: 0;
  }
}
</style>

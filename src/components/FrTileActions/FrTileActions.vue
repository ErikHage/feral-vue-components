<script setup lang="ts">
import type { VNode } from 'vue';
import { FrBtnContextProvider } from '../FrBtn/context';

defineOptions({ name: 'FrTileActions' });

// Buttons on an FrTile shown only while the tile is hovered or holds focus. They keep their space
// while hidden, so the tile does not change shape
const props = defineProps({
  /** Always shown, such as a pin on a tile that is pinned */
  shown: { type: Boolean, default: false },
});

defineSlots<{
  /** The buttons, such as FrIconBtns */
  default?: () => VNode[];
}>();
</script>

<template>
  <span class="fr-tile-actions" :class="{ 'fr-tile-actions--hidden': !props.shown }">
    <fr-btn-context-provider variant="text">
      <slot />
    </fr-btn-context-provider>
  </span>
</template>

<style src="../../styles/tokens.css"></style>
<style>
/* In Vuetify's components layer, so a caller's utility classes (d-none ...) win */
@layer vuetify-components {
  .fr-tile-actions {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    transition: opacity var(--fr-duration-slow);
  }
}

/*
  Only see-through rather than hidden, so they can still be tabbed to. A screen with no hover
  always shows them, or a tap could press a button no one can see
*/
@media (hover: hover) {
  .fr-tile:not(:hover, :focus-within) .fr-tile-actions--hidden {
    opacity: 0;
  }
}
</style>

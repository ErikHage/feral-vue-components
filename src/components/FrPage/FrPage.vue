<script setup lang="ts">
import type { VNode } from 'vue';
import { FrContainer } from '../FrContainer';
import { FrPageTitle } from '../FrPageTitle';

defineOptions({ name: 'FrPage' });

const props = defineProps({
  /** Shown above the content in an FrPageTitle */
  title: { type: String, default: undefined },
  /** A line under the title that gives it context; shown only with a title */
  subtitle: { type: String, default: undefined },
});

defineSlots<{
  /** Replaces the subtitle prop: a line under the title; shown only with a title */
  subtitle?: () => VNode[];
  /** Buttons beside the title, on the right */
  actions?: () => VNode[];
  /** The page's content, across the full width */
  default?: () => VNode[];
}>();
</script>

<!--
  A page: an FrContainer (fluid), then an FrPageTitle given a title (and its subtitle), then the
  content. The caller's attributes (max-width, :fluid="false", class...) fall through onto the
  container. On a phone the page has no side padding, so cards run to the edges of the window, and
  the title block, subtitle included, is inset to line up with the cards' content
-->
<template>
  <fr-container class="fr-page">
    <fr-page-title
      v-if="props.title != null"
      :title="props.title"
      :subtitle="props.subtitle"
      class="mb-6"
    >
      <template v-if="$slots.subtitle" #subtitle>
        <slot name="subtitle" />
      </template>
      <template v-if="$slots.actions" #actions>
        <slot name="actions" />
      </template>
    </fr-page-title>
    <slot />
  </fr-container>
</template>

<!--
  Below Vuetify's sm breakpoint (600px), the page drops VContainer's 16px a side, and the title is
  inset by FrCard's default padding (24px), so it lines up with the content of the cards below it.
  In Vuetify's components layer, after VContainer's own rule: a caller's utility classes (px-4)
  still win
-->
<style>
@layer vuetify-components {
  @media (max-width: 599.98px) {
    .fr-page {
      padding-inline: 0;
    }

    .fr-page > .fr-page-title {
      padding-inline: 24px;
    }
  }
}
</style>

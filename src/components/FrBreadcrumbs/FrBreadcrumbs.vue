<script setup lang="ts">
import { computed, type PropType } from 'vue';
import { VBreadcrumbs } from 'vuetify/components/VBreadcrumbs';
import { VIcon } from 'vuetify/components/VIcon';
import type { FrBreadcrumbItem } from './types';
import { useFrLabels } from '../FrLabelsProvider/labels';

defineOptions({ name: 'FrBreadcrumbs' });

const labels = useFrLabels();

// The trail to the current page. Each item is { title, to } (a route location) or
// { title, href }; an item with neither, or with disabled, is not a link (such as the current
// page)
const props = defineProps({
  items: { type: Array as PropType<readonly FrBreadcrumbItem[]>, required: true },
});

defineSlots<Record<never, never>>();

// Each item is marked, so tests find the crumbs without Vuetify's class
const ITEM_CLASS = 'fr-breadcrumbs__item';

// The last item is the current page; the others are only matched exactly, so a route a crumb
// leads to is not mistaken for the current page
const trail = computed(() =>
  props.items.map((item, index) =>
    index === props.items.length - 1
      ? { ...item, active: true, class: ITEM_CLASS }
      : { ...item, exact: true, class: ITEM_CLASS },
  ),
);
</script>

<!--
  A nav landmark around one VBreadcrumbs, on one line: a trail too long for its space is cut off
  at the edge. The caller's attributes (id, class...) land on the nav
-->
<template>
  <nav class="fr-breadcrumbs" :aria-label="labels.breadcrumbs">
    <v-breadcrumbs
      :items="trail"
      density="compact"
      class="fr-breadcrumbs__trail text-body-medium font-weight-medium"
    >
      <template #divider>
        <v-icon icon="$next" size="small" class="text-medium-emphasis" />
      </template>
    </v-breadcrumbs>
  </nav>
</template>

<style>
/* It shrinks to the space it is given, in a toolbar say, rather than pushing past it */
.fr-breadcrumbs {
  min-width: 0;
  overflow: hidden;
}

/* The trail starts flush with the page's content beneath it, not inset by Vuetify's padding */
.fr-breadcrumbs__trail.v-breadcrumbs {
  flex-wrap: nowrap;
  padding-inline: 0;
  white-space: nowrap;
}

.fr-breadcrumbs__trail > .v-breadcrumbs-item:first-child {
  padding-inline-start: 0;
}

.fr-breadcrumbs__trail .v-breadcrumbs-divider {
  padding: 0 2px;
}
</style>

<script setup lang="ts" generic="Item">
import type { VNode } from 'vue';
import { VTimeline, VTimelineItem } from 'vuetify/components/VTimeline';
import { vuetifyColor } from '../../utils/colors';
import type { FrTimelineItemScope, FrTimelineReader } from './types';

defineOptions({ name: 'FrTimeline' });

// Events in order down a line, each marked by a dot, with its content from the item slot
const props = withDefaults(
  defineProps<{
    /** The events, in the order shown */
    items?: readonly Item[];
    /** Each dot's colour, a tone or a hue: a key of the item, or a function of it. Unset, grey */
    color?: FrTimelineReader<Item>;
    /**
     * What each dot's colour means, such as Failed, read out before its content, as the colour
     * cannot be: a key of the item, or a function of it
     */
    statusLabel?: FrTimelineReader<Item>;
    /** small: compact, with smaller dots */
    size?: 'small';
  }>(),
  { items: () => [], color: undefined, statusLabel: undefined, size: undefined },
);

defineSlots<{
  /** An event's content. Given the item and its index */
  item?: (scope: FrTimelineItemScope<Item>) => VNode[];
}>();

// A soft grey for a dot with no colour of its own
const NO_COLOR = 'grey-lighten-1';

function read(reader: FrTimelineReader<Item> | undefined, item: Item): string | undefined {
  if (typeof reader === 'function') return reader(item);
  if (reader === undefined || item === null || typeof item !== 'object') return undefined;
  const value = item[reader];
  return typeof value === 'string' ? value : undefined;
}

function dotColor(item: Item): string {
  return vuetifyColor(read(props.color, item)) ?? NO_COLOR;
}
</script>

<!--
  A VTimeline with every event on its end side, its content aligned to the top of its dot. It is
  a list, each event an item of it, so its length is read out
-->
<template>
  <v-timeline
    class="fr-timeline"
    :density="props.size === 'small' ? 'compact' : undefined"
    side="end"
    align="start"
    role="list"
  >
    <v-timeline-item
      v-for="(item, index) in props.items"
      :key="index"
      :dot-color="dotColor(item)"
      :size="props.size === 'small' ? 'x-small' : 'small'"
      role="listitem"
    >
      <span v-if="read(props.statusLabel, item)" class="d-sr-only">
        {{ read(props.statusLabel, item) }}:
      </span>
      <slot name="item" :item="item" :index="index" />
    </v-timeline-item>
  </v-timeline>
</template>

<style>
/* Vuetify centres a timeline in its container; with every event on one side it reads better from the start */
.fr-timeline.v-timeline--vertical {
  justify-content: start;
}

/* Nothing sits opposite the events, so their empty side takes no room: the dots line up with the start */
.fr-timeline.v-timeline--vertical > .v-timeline-item > .v-timeline-item__opposite {
  padding: 0;
}
</style>

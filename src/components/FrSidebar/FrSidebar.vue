<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, type PropType, ref, type VNode } from 'vue';
import { cssLength } from '../../utils/css-length';
import type { FrSidebarFill, FrSidebarSide } from './types';

defineOptions({ name: 'FrSidebar' });

// A narrow aside, such as a menu, beside main content that takes the rest of the row. Once the
// main content would be narrower than half the row, the aside moves above it (or below it, at the
// end) instead
const props = defineProps({
  /** Makes the aside a landmark of this name, such as Filters, for screen reader users to jump to */
  asideLabel: { type: String, default: undefined },
  /** The aside's width, in pixels or any CSS length */
  asideWidth: { type: [Number, String], default: 240 },
  /** Which side of the main content the aside sits on */
  side: {
    type: String as PropType<FrSidebarSide>,
    default: 'start',
    validator: (value: string) => ['start', 'end'].includes(value),
  },
  /**
   * The aside stays in view while the main content scrolls past, as long as it sits beside it; a
   * number keeps it that many pixels below the top, such as under an app bar
   */
  sticky: { type: [Boolean, Number], default: false },
  /**
   * How the two share their height: both grow to the taller of the two, such as a card beside a
   * list; main grows to at least the aside's height while the aside keeps its own; aside is as
   * tall as the main content and no taller, scrolling within it (moved above or below the main
   * content, it keeps a modest height)
   */
  fill: {
    type: String as PropType<FrSidebarFill>,
    default: undefined,
    validator: (value: string) => ['both', 'main', 'aside'].includes(value),
  },
});

const slots = defineSlots<{
  /** The narrow part, such as a menu or filters */
  aside?: () => VNode[];
  /** The main content, taking the rest of the row */
  default?: () => VNode[];
}>();

const root = ref<HTMLElement | null>(null);
const aside = ref<HTMLElement | null>(null);
const main = ref<HTMLElement | null>(null);
// Whether the aside has moved above or below the main content, onto a row of its own
const wrapped = ref(false);
let observer: ResizeObserver | undefined;

// Side by side, the two parts start at the same height; wrapped, one starts below the other
function measure() {
  wrapped.value =
    aside.value !== null &&
    Math.round(aside.value.getBoundingClientRect().top) !==
      Math.round(main.value!.getBoundingClientRect().top);
}

// Wrapping changes only a sticky aside, which would cover the main content scrolling under it, and
// a fitted one, which takes a modest height of its own once the main content no longer sets it
onMounted(() => {
  if ((props.sticky !== false || props.fill === 'aside') && typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(measure);
    observer.observe(root.value!);
  }
});
onBeforeUnmount(() => observer?.disconnect());

const isSticky = computed(() => props.sticky !== false && !wrapped.value);

const asideStyle = computed(() => ({
  flexBasis: cssLength(props.asideWidth),
  top: isSticky.value ? `${props.sticky === true ? 0 : props.sticky}px` : undefined,
}));
</script>

<!--
  A wrapping flex row: the aside grows from its width, the main content from nothing but far
  faster, and never below half the row, so the aside wraps once the row is too narrow for both
-->
<template>
  <div
    ref="root"
    class="fr-sidebar ga-3"
    :class="{
      'fr-sidebar--end': side === 'end',
      [`fr-sidebar--fill-${fill}`]: fill && (fill !== 'aside' || slots.aside),
      'fr-sidebar--wrapped': wrapped,
    }"
  >
    <component
      :is="asideLabel ? 'aside' : 'div'"
      v-if="slots.aside"
      ref="aside"
      class="fr-sidebar__aside"
      :class="{ 'fr-sidebar__aside--sticky': isSticky }"
      :style="asideStyle"
      :aria-label="asideLabel"
    >
      <slot name="aside" />
    </component>
    <div ref="main" class="fr-sidebar__main"><slot /></div>
  </div>
</template>

<style>
/* In Vuetify's components layer, so a caller's utility classes win */
@layer vuetify-components {
  .fr-sidebar {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
  }

  .fr-sidebar__aside {
    flex-grow: 1;
    min-width: 0;
  }

  .fr-sidebar--end > .fr-sidebar__aside {
    order: 1;
  }

  .fr-sidebar__aside--sticky {
    position: sticky;
  }

  .fr-sidebar__main {
    flex-basis: 0;
    flex-grow: 999;
    min-width: 50%;
  }

  /* Both grow to the taller of the two, and what each holds with it */
  .fr-sidebar--fill-both {
    align-items: stretch;
  }

  .fr-sidebar--fill-both > .fr-sidebar__aside,
  .fr-sidebar--fill-both > .fr-sidebar__main,
  .fr-sidebar--fill-main > .fr-sidebar__main {
    display: flex;
    flex-direction: column;
  }

  .fr-sidebar--fill-both > .fr-sidebar__aside > *,
  .fr-sidebar--fill-both > .fr-sidebar__main > *,
  .fr-sidebar--fill-main > .fr-sidebar__main > * {
    flex-grow: 1;
  }

  /* The main content grows to at least the aside's height, which keeps its own */
  .fr-sidebar--fill-main > .fr-sidebar__main {
    align-self: stretch;
  }

  /* Sized to nothing itself, the aside takes the row's height, which the main content alone sets */
  .fr-sidebar--fill-aside {
    align-items: stretch;
  }

  .fr-sidebar--fill-aside > .fr-sidebar__aside {
    contain: size;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
  }

  /* Above or below the main content, a modest height of its own */
  .fr-sidebar--fill-aside.fr-sidebar--wrapped > .fr-sidebar__aside {
    min-height: 320px;
  }

  .fr-sidebar--fill-aside > .fr-sidebar__aside > * {
    flex-grow: 1;
    min-height: 0;
  }
}
</style>

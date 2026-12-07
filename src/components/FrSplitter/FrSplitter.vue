<script setup lang="ts">
import { computed, type PropType, ref, type VNode } from 'vue';
import { cssLength } from '../../utils/css-length';
import type { FrSplitterDirection } from './types';

defineOptions({ name: 'FrSplitter' });

// Two panes side by side (row) or one above the other (column), with a handle between them the
// viewer drags, or moves with the arrow keys (Home and End for the limits), to share out the
// space. The first pane's share, as a percentage, is the v-model, so the app can remember it
const props = defineProps({
  /** How the panes sit: side by side (row) or one above the other (column) */
  direction: {
    type: String as PropType<FrSplitterDirection>,
    default: 'row',
    validator: (value: string) => ['row', 'column'].includes(value),
  },
  /** The first pane's least share, in percent */
  min: { type: Number, default: 10 },
  /** The first pane's greatest share, in percent */
  max: { type: Number, default: 90 },
  /** What the handle resizes, for assistive technology, such as Instruments */
  label: { type: String, required: true },
  /**
   * Its height, in pixels or any CSS length, such as what is left of the window below an app
   * bar; unset, it fills what holds it
   */
  height: { type: [Number, String], default: undefined },
});

/** The first pane's share, in percent */
const share = defineModel<number>({ default: 50 });

defineSlots<{
  /** The first pane: on the left, or on top in a column */
  first?: () => VNode[];
  /** The second pane: on the right, or below in a column */
  second?: () => VNode[];
}>();

// Each arrow key press moves the handle by this share, in percent
const KEY_STEP = 5;

const root = ref<HTMLElement | null>(null);
const handle = ref<HTMLElement | null>(null);

const clamp = (value: number) => Math.min(props.max, Math.max(props.min, value));
const shown = computed(() => clamp(share.value));

const style = computed(() => ({
  '--fr-splitter-first': `${shown.value}%`,
  height: props.height === undefined ? undefined : cssLength(props.height),
}));

function set(value: number) {
  const next = clamp(value);
  if (next !== share.value) {
    share.value = next;
  }
}

function onKey(event: KeyboardEvent) {
  const row = props.direction === 'row';
  if (event.key === (row ? 'ArrowRight' : 'ArrowDown')) {
    set(shown.value + KEY_STEP);
  } else if (event.key === (row ? 'ArrowLeft' : 'ArrowUp')) {
    set(shown.value - KEY_STEP);
  } else if (event.key === 'Home') {
    set(props.min);
  } else if (event.key === 'End') {
    set(props.max);
  } else {
    return;
  }
  event.preventDefault();
}

// The splitter's edges, measured as a drag starts; null while not dragging
let bounds: { start: number; extent: number } | null = null;

// The handle captures the pointer, so the drag carries on outside it, and outside the window.
// Preventing the default stops the drag selecting text, but stops the browser focusing the
// handle too, so it is focused here, ready for the arrow keys
function startDrag(event: PointerEvent) {
  const rect = root.value!.getBoundingClientRect();
  const row = props.direction === 'row';
  const extent = row ? rect.width : rect.height;
  if (event.button !== 0 || !extent) {
    return;
  }
  bounds = { start: row ? rect.left : rect.top, extent };
  handle.value!.setPointerCapture(event.pointerId);
  handle.value!.focus();
  event.preventDefault();
}

function drag(event: PointerEvent) {
  if (bounds) {
    const offset = (props.direction === 'row' ? event.clientX : event.clientY) - bounds.start;
    set((offset / bounds.extent) * 100);
  }
}

function stopDrag() {
  bounds = null;
}
</script>

<!--
  A three-track grid: the first pane's share, the 12px handle, and the rest. The caller's
  attributes fall through onto the root div
-->
<template>
  <div ref="root" class="fr-splitter" :class="`fr-splitter--${direction}`" :style="style">
    <div class="fr-splitter__pane"><slot name="first" /></div>
    <div
      ref="handle"
      class="fr-splitter__handle"
      role="separator"
      tabindex="0"
      :aria-orientation="direction === 'row' ? 'vertical' : 'horizontal'"
      :aria-valuenow="Math.round(shown)"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :aria-label="label"
      @pointerdown="startDrag"
      @pointermove="drag"
      @pointerup="stopDrag"
      @lostpointercapture="stopDrag"
      @keydown="onKey"
    />
    <div class="fr-splitter__pane"><slot name="second" /></div>
  </div>
</template>

<style>
/* In Vuetify's components layer, so a caller's utility classes win */
@layer vuetify-components {
  .fr-splitter {
    display: grid;
    min-height: 0;
    height: 100%;
  }

  .fr-splitter--row {
    grid-template-columns: minmax(0, var(--fr-splitter-first)) 12px minmax(0, 1fr);
  }

  .fr-splitter--column {
    grid-template-rows: minmax(0, var(--fr-splitter-first)) 12px minmax(0, 1fr);
  }

  /* One cell: what the pane holds, such as a card, fills it, scrolling past its edges */
  .fr-splitter__pane {
    display: grid;
    min-width: 0;
    min-height: 0;
    overflow: auto;
  }

  .fr-splitter__handle {
    position: relative;
    touch-action: none;
  }

  .fr-splitter--row > .fr-splitter__handle {
    cursor: col-resize;
  }

  .fr-splitter--column > .fr-splitter__handle {
    cursor: row-resize;
  }

  /* A 2px line down the middle of the handle, primary while hovered or focused by keyboard */
  .fr-splitter__handle::after {
    content: '';
    position: absolute;
    background: rgba(var(--v-theme-on-surface), var(--v-border-opacity));
    border-radius: 2px;
  }

  .fr-splitter--row > .fr-splitter__handle::after {
    top: 0;
    bottom: 0;
    left: 5px;
    width: 2px;
  }

  .fr-splitter--column > .fr-splitter__handle::after {
    left: 0;
    right: 0;
    top: 5px;
    height: 2px;
  }

  .fr-splitter__handle:hover::after,
  .fr-splitter__handle:focus-visible::after {
    background: rgb(var(--v-theme-primary));
  }

  .fr-splitter__handle:focus-visible {
    outline: none;
  }
}
</style>

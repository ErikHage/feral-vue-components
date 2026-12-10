<script setup lang="ts">
import {
  computed,
  inject,
  onBeforeUnmount,
  onMounted,
  ref,
  type PropType,
  type Ref,
  type VNode,
} from 'vue';
import type { FrOverlayLocation } from './types';

defineOptions({ name: 'FrOverlay' });

// Holds something over the whole window, such as a stamp or a mascot in a corner of a wallboard.
// Clicks pass through it to the page beneath
const props = defineProps({
  /** Where its content sits: centred on the window, or in a corner */
  location: {
    type: String as PropType<FrOverlayLocation>,
    default: 'center',
    validator: (value: string) =>
      ['center', 'bottom-end', 'bottom-start', 'top-end', 'top-start'].includes(value),
  },
  /** Shades the page beneath a little */
  backdrop: { type: Boolean, default: false },
  /** Deprecated, kept until 2.0: use backdrop */
  dimmed: { type: Boolean, default: false },
  /** Keeps to the page, clear of the app shell's bar, drawer and pinned footer, rather than the whole window */
  clearOfShell: { type: Boolean, default: false },
  /** Fades out while the pointer is over its content, so it never hides what lies beneath for long */
  fadeOnHover: { type: Boolean, default: false },
});

defineSlots<{
  /** What it holds over the page */
  default?: () => VNode[];
}>();

interface LayoutRect {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

// Vuetify's layout, read by the key VLayout provides it under (Vuetify's useLayout throws, and
// Vue warns, outside one). Outside an app layout there is no shell to keep clear of
const layout = inject<{ mainRect: Ref<LayoutRect> } | null>(Symbol.for('vuetify:layout'), null);

const insets = computed(() => {
  if (!props.clearOfShell || !layout) return undefined;
  const { top, right, bottom, left } = layout.mainRect.value;
  return { top: `${top}px`, right: `${right}px`, bottom: `${bottom}px`, left: `${left}px` };
});

const root = ref<HTMLElement>();
const hovered = ref(false);

// Clicks pass through, so the content never hears the pointer itself; it is tracked against the
// content's boxes on the window instead. It listens only while mounted, so the root is there
function onMouseMove(event: MouseEvent) {
  const children = [...(root.value as HTMLElement).children];
  hovered.value = children.some((child) => {
    const box = child.getBoundingClientRect();
    return (
      event.clientX >= box.left &&
      event.clientX <= box.right &&
      event.clientY >= box.top &&
      event.clientY <= box.bottom
    );
  });
}

onMounted(() => {
  if (props.fadeOnHover) window.addEventListener('mousemove', onMouseMove);
});
onBeforeUnmount(() => window.removeEventListener('mousemove', onMouseMove));
</script>

<template>
  <div
    ref="root"
    class="fr-overlay"
    :class="[
      `fr-overlay--${props.location}`,
      { 'fr-overlay--dimmed': props.backdrop || props.dimmed, 'fr-overlay--faded': hovered },
    ]"
    :style="insets"
  >
    <slot />
  </div>
</template>

<style src="../../styles/tokens.css"></style>
<style>
/*
 * Above the app shell's bar and drawer (Vuetify's layout sits near 1000), below Vuetify's
 * dialogs, menus and snackbars (2400 and up). In Vuetify's components layer, so a caller's
 * utility classes win
 */
@layer vuetify-components {
  .fr-overlay {
    position: fixed;
    inset: 0;
    z-index: var(--fr-z-overlay);
    display: flex;
    pointer-events: none;
    transition: opacity var(--fr-duration-fast);
  }

  .fr-overlay > * {
    pointer-events: none;
  }

  .fr-overlay--center {
    align-items: center;
    justify-content: center;
  }

  .fr-overlay--bottom-end {
    align-items: flex-end;
    justify-content: flex-end;
  }

  .fr-overlay--bottom-start {
    align-items: flex-end;
    justify-content: flex-start;
  }

  .fr-overlay--top-end {
    align-items: flex-start;
    justify-content: flex-end;
  }

  .fr-overlay--top-start {
    align-items: flex-start;
    justify-content: flex-start;
  }

  .fr-overlay--faded {
    opacity: 0;
  }

  .fr-overlay--dimmed {
    background-color: rgba(0, 0, 0, 0.1);
  }
}
</style>

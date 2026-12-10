<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { FrFab } from '../FrFab';
import { useFrLabels } from '../FrLabelsProvider/labels';

defineOptions({ name: 'FrBackToTop' });

const labels = useFrLabels();

// A button floating in the window's corner that scrolls a long page back to its top, shown once
// the page has scrolled past threshold pixels. Its other attributes (id, location...) reach FrFab
const props = defineProps({
  /** How far down, in pixels, the page must scroll before the button shows */
  threshold: { type: Number, default: 400 },
  /** The button's accessible name */
  label: { type: String, default: undefined },
});

defineSlots<Record<never, never>>();

const shown = ref(false);

function update() {
  shown.value = window.scrollY > props.threshold;
}

/**
 * The button hides once the page is back at its top, and would take keyboard focus with it: focus
 * goes to the page's main region instead, so the next Tab starts from the top of the page
 */
function focusTop() {
  const main = document.querySelector('main');
  if (!main) {
    (document.activeElement as HTMLElement | null)?.blur();
    return;
  }
  if (!main.hasAttribute('tabindex')) {
    main.setAttribute('tabindex', '-1');
    main.addEventListener('blur', () => main.removeAttribute('tabindex'), { once: true });
  }
  main.focus({ preventScroll: true });
}

function toTop() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  focusTop();
}

onMounted(() => {
  update();
  window.addEventListener('scroll', update, { passive: true });
});

onBeforeUnmount(() => window.removeEventListener('scroll', update));
</script>

<template>
  <fr-fab
    :model-value="shown"
    class="fr-back-to-top"
    icon="mdi-arrow-up"
    :label="props.label ?? labels.backToTop"
    @click="toTop"
  />
</template>

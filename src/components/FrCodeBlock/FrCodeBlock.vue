<script setup lang="ts">
import { computed, ref, type VNode } from 'vue';
import { useCopy } from '../../utils/copy';
import { FrIconBtn } from '../FrIconBtn';

defineOptions({ name: 'FrCodeBlock' });

// Preformatted text, such as a JSON payload, in a fixed-width font on a tinted panel. Long lines
// wrap; past max-height it scrolls
const props = defineProps({
  /** Past this height, in pixels or any CSS length, it scrolls */
  maxHeight: { type: [Number, String], default: undefined },
  /**
   * Names the block and puts it in the tab order, so a long one can be scrolled by keyboard, such
   * as Request body
   */
  label: { type: String, default: undefined },
  /** A button in the corner copies the text, such as a command to paste into a terminal */
  copyable: { type: Boolean, default: false },
});

defineSlots<{
  /** The code, shown as written: whitespace and line breaks are kept */
  default?: () => VNode[];
}>();

const block = ref<HTMLPreElement>();

// The text as shown, without the copy button and its announcement
const { state, copy } = useCopy(() => {
  const text = block.value!.cloneNode(true) as HTMLPreElement;
  text
    .querySelectorAll('.fr-code-block__copy, .fr-code-block__status')
    .forEach((el) => el.remove());
  // An element's textContent is never null, only a document's
  return text.textContent as string;
});

const style = computed(() =>
  props.maxHeight === undefined
    ? undefined
    : {
        maxHeight: typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : props.maxHeight,
      },
);

const region = computed(() =>
  props.label ? { role: 'region', 'aria-label': props.label, tabindex: '0' } : {},
);
</script>

<!--
  A plain <pre>: no Vuetify component. The caller's attributes fall through onto it. With
  copyable, the button and a live region announcing the copy's outcome come first, the button
  floating in the top corner so the text flows around it. Nothing goes between the tags and the
  slot, so no whitespace is added to the code
-->
<template>
  <pre
    ref="block"
    class="fr-code-block"
    :style="style"
    v-bind="region"
  ><template v-if="props.copyable"><fr-icon-btn
    class="fr-code-block__copy"
    :icon="state.icon"
    :label="state.label"
    :color="state.color"
    size="x-small"
    @click="copy"
  /><span class="fr-code-block__status d-sr-only" aria-live="polite">{{ state.announce }}</span></template><slot /></pre>
</template>

<!--
  In Vuetify's components layer, below its utility classes and any style outside a layer: a
  caller's pa-2, rounded-0 or style still wins. styles.css must load after vuetify/styles
-->
<style src="../../styles/tokens.css"></style>
<style>
@layer vuetify-components {
  /* No margin: Vuetify 4 leaves the browser's on a pre, and the caller sets the spacing */
  .fr-code-block {
    margin: 0;
    padding: 16px;
    border: thin solid rgba(var(--v-border-color), var(--v-border-opacity));
    border-radius: var(--fr-radius-medium);
    background: rgba(var(--v-theme-on-surface), var(--fr-tint-faint));
    font-family: var(--fr-font-mono);
    font-size: 0.8rem;
    line-height: 1.5;
    overflow: auto;
    white-space: pre-wrap;
    word-break: break-word;
  }

  /* Held in the top corner as the block scrolls, the text flowing around it */
  .fr-code-block__copy {
    float: right;
    position: sticky;
    top: 0;
    margin: -8px -8px 0 8px;
  }
}
</style>

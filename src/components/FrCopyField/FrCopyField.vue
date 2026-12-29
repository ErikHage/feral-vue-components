<script setup lang="ts">
import { computed, type PropType } from 'vue';
import { useCopy } from '../../utils/copy';
import { FrIconBtn } from '../FrIconBtn';
import { FrTooltip } from '../FrTooltip';

defineOptions({ name: 'FrCopyField' });

const props = defineProps({
  /** The text shown and copied */
  text: { type: String, required: true },
  /** Shorten long text to its start and end, with an ellipsis between */
  truncate: { type: Boolean, default: false },
  /** How many characters of the start a shortened text keeps */
  startLength: { type: Number, default: 6 },
  /** How many characters of the end a shortened text keeps */
  endLength: { type: Number, default: 4 },
  /** Show the whole text in a tooltip when it is shortened */
  tooltip: { type: Boolean, default: false },
  /**
   * When the copy button shows, on a device that can hover: while the field is hovered or the
   * button has keyboard focus, or always. A touch screen always shows it
   */
  showButton: { type: String as PropType<'hover' | 'always'>, default: 'hover' },
});

const { status, state, copy } = useCopy(() => props.text);

const displayText = computed(() => {
  const { text, startLength, endLength } = props;
  if (!props.truncate || text.length <= startLength + endLength) {
    return text;
  }
  // slice(-0) would be the whole text, so no end is the empty string
  const end = endLength > 0 ? text.slice(-endLength) : '';
  return `${text.slice(0, startLength)}…${end}`;
});

const shortened = computed(() => displayText.value !== props.text);
// The outcome of a copy stays in view, even once the pointer has left
const buttonShown = computed(() => props.showButton === 'always' || status.value !== 'idle');
const showTooltip = computed(() => props.tooltip && shortened.value);
</script>

<!--
  The text, shortened when truncate is set, then a button that copies the whole text. A screen
  reader hears the whole text in place of a shortened one, and hears the copy's outcome from a
  live region. The caller's attributes fall through onto the root span
-->
<template>
  <span class="fr-copy-field d-inline-flex align-center ga-1">
    <fr-tooltip v-if="showTooltip" :text="text">
      <span class="fr-copy-field__text" aria-hidden="true">{{ displayText }}</span>
    </fr-tooltip>
    <span v-else class="fr-copy-field__text" :aria-hidden="shortened || undefined">
      {{ displayText }}
    </span>
    <span v-if="shortened" class="d-sr-only">{{ text }}</span>
    <span class="d-sr-only" aria-live="polite">{{ state.announce }}</span>
    <fr-icon-btn
      class="fr-copy-field__button"
      :class="{ 'fr-copy-field__button--shown': buttonShown }"
      :icon="state.icon"
      :label="state.label"
      :color="state.color"
      size="x-small"
      @click="copy"
    />
  </span>
</template>

<!--
  Unless show-button is always, the button stays hidden until the field is hovered, on devices
  that can hover. A touch screen can't, so there it always shows
-->
<style src="../../styles/tokens.css"></style>
<style>
/* In Vuetify's components layer, so a caller's utility classes win */
@layer vuetify-components {
  /*
    Long text wraps rather than push the button out of view. break-word, not anywhere, which would
    let a table squeeze a column of ids
  */
  .fr-copy-field {
    max-width: 100%;
  }

  .fr-copy-field__text,
  .fr-copy-field > .fr-tooltip__target {
    min-width: 0;
    overflow-wrap: break-word;
  }

  .fr-copy-field__button {
    flex-shrink: 0;
  }
}

@media (hover: hover) {
  .fr-copy-field__button {
    opacity: 0;
    transition: opacity var(--fr-duration-medium) ease;
  }

  .fr-copy-field:hover .fr-copy-field__button,
  .fr-copy-field__button:focus-visible,
  .fr-copy-field__button--shown {
    opacity: 1;
  }
}
</style>

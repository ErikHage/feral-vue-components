<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue';
import { FrIconBtn } from '../FrIconBtn';
import { FrTooltip } from '../FrTooltip';

defineOptions({ name: 'FrCopyField' });

/** How long the button shows that the copy worked, or failed, in ms */
const RESET_DELAY = 2000;

/** The button's look and label for each state */
const STATES = {
  idle: { icon: 'mdi-content-copy', color: undefined, label: 'Copy to clipboard', announce: '' },
  copied: { icon: 'mdi-check', color: 'success', label: 'Copied', announce: 'Copied' },
  failed: {
    icon: 'mdi-alert-circle-outline',
    color: 'danger',
    label: 'Copy failed',
    announce: 'Copy failed',
  },
} as const;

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
});

const status = ref<keyof typeof STATES>('idle');
const state = computed(() => STATES[status.value]);
let resetTimer: ReturnType<typeof setTimeout> | undefined;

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
const showTooltip = computed(() => props.tooltip && shortened.value);

async function copy() {
  try {
    await navigator.clipboard.writeText(props.text);
    status.value = 'copied';
  } catch {
    // No clipboard (a plain-http page that isn't localhost), or the browser denied it
    status.value = 'failed';
  }
  clearTimeout(resetTimer);
  resetTimer = setTimeout(() => (status.value = 'idle'), RESET_DELAY);
}

onBeforeUnmount(() => clearTimeout(resetTimer));
</script>

<!--
  The text, shortened when truncate is set, then a button that copies the whole text. A screen
  reader hears the whole text in place of a shortened one, and hears the copy's outcome from a
  live region. The caller's attributes fall through onto the root span
-->
<template>
  <span class="fr-copy-field d-inline-flex align-center ga-1">
    <fr-tooltip v-if="showTooltip" :text="text">
      <template #activator="{ props: tooltipProps }">
        <span v-bind="tooltipProps" class="fr-copy-field__text" aria-hidden="true">
          {{ displayText }}
        </span>
      </template>
    </fr-tooltip>
    <span v-else class="fr-copy-field__text" :aria-hidden="shortened || undefined">
      {{ displayText }}
    </span>
    <span v-if="shortened" class="d-sr-only">{{ text }}</span>
    <span class="d-sr-only" aria-live="polite">{{ state.announce }}</span>
    <fr-icon-btn
      class="fr-copy-field__button"
      :class="{ 'fr-copy-field__button--shown': status !== 'idle' }"
      :icon="state.icon"
      :label="state.label"
      :color="state.color"
      size="x-small"
      @click="copy"
    />
  </span>
</template>

<!--
  The button stays hidden until the field is hovered, on devices that can hover. A touch screen
  can't, so there it always shows
-->
<style scoped>
@media (hover: hover) {
  .fr-copy-field__button {
    opacity: 0;
    transition: opacity 0.15s ease;
  }

  .fr-copy-field:hover .fr-copy-field__button,
  .fr-copy-field__button:focus-visible,
  .fr-copy-field__button--shown {
    opacity: 1;
  }
}

@media (hover: hover) and (prefers-reduced-motion: reduce) {
  .fr-copy-field__button {
    transition: none;
  }
}
</style>

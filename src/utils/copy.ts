import { computed, onBeforeUnmount, ref } from 'vue';

/** How long a copy button shows that the copy worked, or failed, in ms */
const RESET_DELAY = 2000;

/** A copy button's look and label for each state, and what a live region announces */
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

/**
 * Copies text to the clipboard for a copy button, which shows the outcome for 2 seconds: a check
 * when it worked, an alert when the browser refused or has no clipboard. For FrCopyField and
 * FrCodeBlock. Call it in setup: it clears its timer when the component unmounts
 */
export function useCopy(text: () => string) {
  const status = ref<keyof typeof STATES>('idle');
  let resetTimer: ReturnType<typeof setTimeout> | undefined;

  async function copy() {
    try {
      await navigator.clipboard.writeText(text());
      status.value = 'copied';
    } catch {
      // No clipboard (a plain-http page that isn't localhost), or the browser denied it
      status.value = 'failed';
    }
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => (status.value = 'idle'), RESET_DELAY);
  }

  onBeforeUnmount(() => clearTimeout(resetTimer));

  return { status, state: computed(() => STATES[status.value]), copy };
}

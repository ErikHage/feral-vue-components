<script setup lang="ts">
import type { PropType, VNode } from 'vue';
import { TYPE_SCALE } from '../../utils/type-scale';
import type { FrProseVariant } from './types';

defineOptions({ name: 'FrProse' });

// Written instructions in plain markup (h1 to h4, p, ul, ol, li, a, code, kbd, pre, blockquote,
// strong, table, img), spaced and indented like a document, so hosts write the words without
// classes
const props = defineProps({
  /** The body text's size: body1 is 16px, body2 14px */
  variant: {
    type: String as PropType<FrProseVariant>,
    default: 'body2',
    validator: (value: string) => ['body1', 'body2'].includes(value),
  },
  /**
   * Markup to show in place of the slot, such as markdown rendered to HTML. It is shown as given,
   * so it must be trusted
   */
  html: { type: String, default: undefined },
});

defineSlots<{
  /** The markup, in place of html */
  default?: () => VNode[];
}>();
</script>

<!-- eslint-disable vue/no-v-html -- html is documented as trusted markup only -->
<template>
  <div
    v-if="props.html !== undefined"
    class="fr-prose"
    :class="TYPE_SCALE[props.variant].style"
    v-html="props.html"
  />
  <div v-else class="fr-prose" :class="TYPE_SCALE[props.variant].style"><slot /></div>
</template>

<style src="../../styles/tokens.css"></style>
<style>
/* In Vuetify's components layer, above its reset, so a caller's utility classes still win */
@layer vuetify-components {
  /*
   * Vuetify 4 leaves the browser's own margins on these, so they are cleared and the spacing
   * below is the only spacing. :where keeps this weaker than the rules that follow
   */
  .fr-prose :where(h1, h2, h3, h4, h5, h6, p, ul, ol, dl, dd, pre, blockquote, figure, table) {
    margin: 0;
  }

  .fr-prose > * + * {
    margin-top: 8px;
  }

  .fr-prose ul,
  .fr-prose ol {
    padding-inline-start: 24px;
  }

  .fr-prose ul {
    list-style: disc;
  }

  .fr-prose ol {
    list-style: decimal;
  }

  .fr-prose li + li {
    margin-top: 2px;
  }

  .fr-prose a {
    color: rgb(var(--v-theme-primary));
    text-decoration: underline;
  }

  .fr-prose strong {
    font-weight: 600;
  }

  .fr-prose h1,
  .fr-prose h2,
  .fr-prose h3,
  .fr-prose h4 {
    font-weight: 500;
    line-height: 1.3;
  }

  .fr-prose * + h1,
  .fr-prose * + h2,
  .fr-prose * + h3,
  .fr-prose * + h4 {
    margin-top: 16px;
  }

  .fr-prose h1 {
    font-size: 1.5rem;
  }

  .fr-prose h2 {
    font-size: 1.25rem;
  }

  .fr-prose h3 {
    font-size: 1.1rem;
  }

  .fr-prose h4 {
    font-size: 1rem;
  }

  .fr-prose code,
  .fr-prose kbd,
  .fr-prose pre {
    font-family: var(--fr-font-mono);
    border-radius: var(--fr-radius-small);
    background: rgba(var(--v-theme-on-surface), var(--fr-tint-subtle));
  }

  .fr-prose code,
  .fr-prose kbd {
    padding: 0 4px;
  }

  .fr-prose pre {
    white-space: pre-wrap;
    padding: 8px 12px;
  }

  .fr-prose pre code {
    padding: 0;
    background: none;
  }

  .fr-prose blockquote {
    font-style: italic;
    padding-inline-start: 12px;
    border-inline-start: 3px solid rgba(var(--v-theme-on-surface), 0.2);
  }

  .fr-prose table {
    width: 100%;
    border-collapse: collapse;
  }

  .fr-prose th,
  .fr-prose td {
    padding: 6px 12px;
    text-align: start;
    border-bottom: thin solid rgba(var(--v-border-color), var(--v-border-opacity));
  }

  .fr-prose th {
    font-weight: 600;
  }

  /* An image, such as a screenshot, shrinks to the column rather than spilling past it */
  .fr-prose img {
    max-width: 100%;
    height: auto;
  }
}
</style>

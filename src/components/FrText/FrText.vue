<script setup lang="ts">
import {
  computed,
  mergeProps,
  onMounted,
  type PropType,
  resolveDynamicComponent,
  useAttrs,
  type VNode,
  warn,
} from 'vue';
import type { VBtn } from 'vuetify/components/VBtn';
import { isColor, vuetifyColor } from '../../utils/colors';
import { pressableAttrs } from '../../utils/pressable';
import { TYPE_SCALE } from '../../utils/type-scale';
import type { FrTextAlign, FrTextColor, FrTextVariant, FrTextWeight } from './types';

type RouteTo = InstanceType<typeof VBtn>['$props']['to'];

// The attributes are bound by hand, so a routed text can leave out a caller's href, which would
// replace the one RouterLink makes
defineOptions({ name: 'FrText', inheritAttrs: false });

/** The elements that are inline, so need to be a box before they can truncate or have a width */
const INLINE_TAGS = ['span', 'a'];

const props = defineProps({
  /** The step of the type scale: its size, and the element it renders as */
  variant: {
    type: String as PropType<FrTextVariant>,
    default: 'body1',
    validator: (value: string) => Object.hasOwn(TYPE_SCALE, value),
  },
  /** The element to render as, in place of the variant's: 'span' for body text within a line */
  as: { type: String, default: undefined },
  /**
   * A route to go to, as RouterLink's `to`: it renders as the router's link (an a), so the app
   * navigates without reloading the page. It wins over `as` and `href`
   */
  to: { type: [String, Object] as PropType<RouteTo>, default: undefined },
  /** How heavy the letters are, in place of the variant's weight */
  weight: {
    type: String as PropType<FrTextWeight>,
    default: undefined,
    validator: (value: string) =>
      ['light', 'regular', 'medium', 'semibold', 'bold', 'black'].includes(value),
  },
  /** Medium emphasis: the secondary text colour. A color takes its place */
  muted: { type: Boolean, default: false },
  /** A tone, a hue, contrast (white), or a colour the app registered */
  color: {
    type: String as PropType<FrTextColor>,
    default: undefined,
    validator: (value: string) => isColor(value) || value === 'contrast',
  },
  /** Where the lines sit across the width */
  align: {
    type: String as PropType<FrTextAlign>,
    default: undefined,
    validator: (value: string) => ['start', 'center', 'end'].includes(value),
  },
  /** One line, ending in an ellipsis when it overflows; 'start' puts the ellipsis at the start */
  truncate: {
    type: [Boolean, String] as PropType<boolean | 'start'>,
    default: false,
    validator: (value: boolean | string) => typeof value === 'boolean' || value === 'start',
  },
  /** The widest the text may be, in px */
  maxWidth: { type: Number, default: undefined },
  /** The most lines to show, ending in an ellipsis */
  lines: { type: Number, default: undefined },
  /** In capitals */
  uppercase: { type: Boolean, default: false },
  /** Struck through */
  strike: { type: Boolean, default: false },
  /** In italics */
  italic: { type: Boolean, default: false },
  /**
   * Clickable: a pointer, and an underline on hover. Unless it renders as an a, it acts as a
   * button too: it takes focus, and Enter or Space clicks it
   */
  link: { type: Boolean, default: false },
  /** In a monospace font */
  monospace: { type: Boolean, default: false },
  /** Digits of equal width, so numbers line up in columns */
  tabular: { type: Boolean, default: false },
  /** Break a long word that would overflow */
  breakWords: { type: Boolean, default: false },
  /** Keep the text's line breaks and spaces, wrapping as usual */
  keepLines: { type: Boolean, default: false },
});

defineSlots<{
  /** The text */
  default?: () => VNode[];
}>();

const attrs = useAttrs();

// The app's RouterLink, found the way Vuetify finds it, so the library needs no router of its
// own: a string means the app has none
const routerLink = resolveDynamicComponent('RouterLink');
const routed = computed(() => props.to !== undefined && typeof routerLink !== 'string');

const tag = computed(() => props.as || TYPE_SCALE[props.variant].tag);
// RouterLink renders an a, so a routed text is styled as one
const isAnchor = computed(() => routed.value || tag.value === 'a');

// The colour Vuetify draws it in: danger is error, contrast is white, and neutral is no colour
const textColor = computed(() => vuetifyColor(props.color));

const style = computed(() => {
  const style: Record<string, string | number> = {};
  if (props.lines !== undefined) style.WebkitLineClamp = props.lines;
  if (props.maxWidth !== undefined) style.maxWidth = `${props.maxWidth}px`;
  return Object.keys(style).length ? style : undefined;
});

const classes = computed(() => [
  'fr-text',
  TYPE_SCALE[props.variant].style,
  props.weight && `font-weight-${props.weight}`,
  props.muted && !textColor.value && 'text-medium-emphasis',
  textColor.value && `text-${textColor.value}`,
  props.align && `text-${props.align}`,
  props.truncate && 'text-truncate',
  props.truncate === 'start' && 'fr-text--truncate-start',
  props.lines !== undefined && 'fr-text--clamped',
  (isAnchor.value || INLINE_TAGS.includes(tag.value)) &&
    (props.truncate || props.maxWidth !== undefined) &&
    'fr-text--box',
  props.uppercase && 'text-uppercase',
  props.strike && 'text-decoration-line-through',
  props.italic && 'font-italic',
  props.link && 'fr-text--link',
  props.monospace && 'fr-text--mono',
  props.tabular && 'fr-text--tabular',
  props.breakWords && 'text-break',
  props.keepLines && 'text-pre-wrap',
  // a link in the primary colour, always underlined, so it shows as a link without a hover
  isAnchor.value && 'fr-text--anchor',
]);

const pressable = computed(() => (props.link && !isAnchor.value ? pressableAttrs() : {}));

// Functions, not computeds: useAttrs is not reactive, so these run on each render instead
/** The caller's attributes without href */
function linkAttrs() {
  return Object.fromEntries(Object.entries(attrs).filter(([name]) => name !== 'href'));
}
/** The caller's attributes, with a link's own; a caller's keydown listener runs as well */
function textAttrs() {
  return mergeProps(attrs, pressable.value);
}

// Vue drops warn from production builds
onMounted(() => {
  if (props.to === undefined) {
    return;
  }
  if (!routed.value) {
    warn('FrText has `to` but the app has no RouterLink, so it renders as plain text.');
  } else if (attrs.href !== undefined) {
    warn('FrText has both `to` and `href`; `to` wins.');
  }
});
</script>

<!--
  The default slot's text, styled by the props, in the variant's element or the one `as` names,
  or in the app's RouterLink given `to`. The caller's attributes land on it; its classes and style
  merge with these. A RouterLink is not handed the caller's href, which would replace its own
-->
<template>
  <component
    :is="routerLink"
    v-if="routed"
    v-bind="linkAttrs()"
    :to="props.to"
    :class="classes"
    :style="style"
  >
    <slot />
  </component>
  <component :is="tag" v-else v-bind="textAttrs()" :class="classes" :style="style">
    <slot />
  </component>
</template>

<!--
  In Vuetify's components layer, below its utility classes: a style outside any layer would beat
  them all, so an h1's weight would beat weight="bold", the anchor's inherited colour would beat
  color, and truncate="start"'s left alignment would beat align. styles.css must load after
  vuetify/styles, or this declares the layer first and puts it below Vuetify's core.

  monospace sets Vuetify's font variables as well as the font: the type scale's classes take
  their font from those variables, in a higher layer than this one
-->
<style>
@layer vuetify-components {
  /*
    Vuetify 4 leaves the browser's own margins on a p or a heading. The parent's gap or the
    caller's margin classes set the spacing, and a list keeps its indent
  */
  .fr-text {
    margin: 0;
  }

  .fr-text-h1,
  .fr-text-h2,
  .fr-text-h3,
  .fr-text-h4 {
    font-family: Inter, sans-serif;
    font-weight: 400;
    line-height: 1.25;
    letter-spacing: normal;
  }

  .fr-text-h1 {
    font-size: 2.5em;
  }

  .fr-text-h2 {
    font-size: 2.25em;
  }

  .fr-text-h3 {
    font-size: 2em;
  }

  .fr-text-h4 {
    font-size: 1.75em;
  }

  .fr-text--anchor {
    color: rgb(var(--v-theme-primary));
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }

  .fr-text--truncate-start {
    direction: rtl;
    text-align: left;
  }

  /*
    Left-to-right marks at each end: right-to-left direction would otherwise move punctuation at
    the ends to the other side, so /home/notes.md would read home/notes.md/
  */
  .fr-text--truncate-start::before,
  .fr-text--truncate-start::after {
    content: '\200E';
  }

  .fr-text--clamped {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .fr-text--box {
    display: inline-block;
    max-width: 100%;
    vertical-align: bottom;
  }

  .fr-text--mono {
    --fr-font-mono:
      'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace;
    --v-font-body: var(--fr-font-mono);
    --v-font-heading: var(--fr-font-mono);
    font-family: var(--fr-font-mono);
  }

  .fr-text--tabular {
    font-variant-numeric: tabular-nums;
  }

  .fr-text--link {
    cursor: pointer;
  }

  .fr-text--link:hover {
    text-decoration: underline;
  }
}
</style>

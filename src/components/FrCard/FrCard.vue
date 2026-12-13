<script setup lang="ts">
import { computed, mergeProps, type PropType, useAttrs, useSlots, type VNode } from 'vue';
import {
  VCard,
  VCardActions,
  VCardItem,
  VCardSubtitle,
  VCardTitle,
} from 'vuetify/components/VCard';
import { VSpacer } from 'vuetify/components/VGrid';
import { isColor, vuetifyColor } from '../../utils/colors';
import { pressableAttrs } from '../../utils/pressable';
import { FrBtnContextProvider } from '../FrBtn/context';
import type { FrCardPadding, FrCardVariant } from './types';

// The caller's attributes are bound before the look, so the look wins over them
defineOptions({ name: 'FrCard', inheritAttrs: false });

// A surface that groups related content, with standard padding. Cards stacked one after another
// space themselves apart
const props = defineProps({
  title: { type: String, default: undefined },
  subtitle: { type: String, default: undefined },
  /** Makes the title a heading at this level (2-6), where it heads a section of the page */
  headingLevel: {
    type: Number as PropType<2 | 3 | 4 | 5 | 6>,
    default: undefined,
    validator: (value: number) => value >= 2 && value <= 6,
  },
  /** small for a card within a card, such as a section of what the outer card holds */
  titleSize: {
    type: String as PropType<'small'>,
    default: undefined,
    validator: (value: string) => ['small'].includes(value),
  },
  /** Deprecated, kept until 2.0: tonal is `tonal`, and outlined is `transparent` with `bordered` */
  variant: {
    type: String as PropType<FrCardVariant>,
    default: 'flat',
    validator: (value: string) => ['flat', 'tonal', 'outlined'].includes(value),
  },
  /** The space between its edge and its content; none for content that runs to the edge, such as a table */
  padding: {
    type: String as PropType<FrCardPadding>,
    default: 'medium',
    validator: (value: string) => ['none', 'x-small', 'small', 'medium', 'large'].includes(value),
  },
  /**
   * Lets a long title and subtitle wrap onto more lines rather than end in an ellipsis, such as a
   * long title on a phone
   */
  wrapTitle: { type: Boolean, default: false },
  /** A thin border */
  bordered: { type: Boolean, default: false },
  /** A shadow, lifting the card off the page, such as a dialog's */
  raised: { type: Boolean, default: false },
  /** A deep shadow, for something that floats over the page. Wins over raised */
  floating: { type: Boolean, default: false },
  /** No background of its own */
  transparent: { type: Boolean, default: false },
  /** A pale tint of `color`, with its text in the colour */
  tonal: { type: Boolean, default: false },
  /** Its background: a tone or a hue */
  color: { type: String, default: undefined, validator: isColor },
  /** Picked by clicking: a pointer, and its border tints with the primary colour on hover */
  selectable: { type: Boolean, default: false },
  /** The one picked: its border stays primary */
  selected: { type: Boolean, default: false },
  /** A coloured edge down its start side, such as a ticket's priority: a tone or a hue */
  accent: { type: String, default: undefined, validator: isColor },
  /**
   * Its content stretches to the card's full height, such as when a grid row makes the card taller
   * than what it holds; held to a height (such as a docked panel), its content scrolls within it
   * rather than spilling past it
   */
  fill: { type: Boolean, default: false },
  /**
   * Held at this width, in pixels or any CSS length, rather than filling what holds it; narrower
   * when there is less room, such as a dropdown panel
   */
  width: { type: [Number, String], default: undefined },
  /**
   * Stays in view as the page scrolls past it, such as a page's filters above a long list; a
   * number keeps it that many pixels below the top, such as under an app bar
   */
  sticky: { type: [Boolean, Number], default: false },
});

const slots = defineSlots<{
  /** Replaces the title and subtitle, which otherwise come from their props */
  title?: () => VNode[];
  /** Just after the title, beside rather than inside the heading, such as a status chip */
  'title-end'?: () => VNode[];
  /** At the far end of the header, such as a menu or a star */
  'header-end'?: () => VNode[];
  /** The card's body, inset by `padding` */
  default?: () => VNode[];
  /** Buttons along the bottom, pushed to the end; text buttons unless they say otherwise */
  actions?: () => VNode[];
  /** Buttons along the bottom, at the start */
  'actions-start'?: () => VNode[];
}>();

const PADDINGS = {
  none: undefined,
  'x-small': 'pa-3',
  small: 'pa-4',
  medium: 'pa-6',
  large: 'pa-8',
};
// The header and actions share the body's inset, so their edges line up with it
const HEADER_PADDINGS = {
  none: undefined,
  'x-small': 'px-3 pt-3 pb-2',
  small: 'px-4 pt-4 pb-2',
  medium: 'px-6 pt-6 pb-3',
  large: 'px-8 pt-8 pb-4',
};
const ACTIONS_PADDINGS = {
  none: undefined,
  'x-small': 'px-3 pb-3',
  small: 'px-4 pb-4',
  medium: 'px-6 pb-6',
  large: 'px-8 pb-8',
};
// The default title size is Vuetify's own (22px); small is 16px, medium weight
const TITLE_SIZES = { small: 'text-title-medium' };

const attrs = useAttrs();
const allSlots = useSlots();

const hasHeader = computed(() =>
  Boolean(props.title || props.subtitle || allSlots.title || allSlots['header-end']),
);
const hasActions = computed(() => Boolean(allSlots.actions || allSlots['actions-start']));
const hasHeaderOrActions = computed(() => hasHeader.value || hasActions.value);
const titleTag = computed(() => (props.headingLevel ? `h${props.headingLevel}` : undefined));
const accentColor = computed(() => vuetifyColor(props.accent));

// The look flags, with the deprecated variant read as them
const tonal = computed(() => props.tonal || props.variant === 'tonal');
const transparent = computed(() => props.transparent || props.variant === 'outlined');
const vuetifyVariant = computed(() => {
  if (tonal.value) return 'tonal';
  if (props.variant === 'outlined' || (props.transparent && props.bordered)) return 'outlined';
  if (props.transparent) return 'text';
  return props.raised || props.floating ? 'elevated' : 'flat';
});

const cardStyle = computed(() => ({
  ...(props.width === undefined
    ? {}
    : {
        width: typeof props.width === 'number' ? `${props.width}px` : props.width,
        maxWidth: '100%',
      }),
  ...(props.sticky === false ? {} : { top: `${props.sticky === true ? 0 : props.sticky}px` }),
}));

// A selectable or clicked card is a div underneath, so it is made a button. A function, not a
// computed: the attributes aren't reactive, but the template re-renders when they change
function pressable() {
  return props.selectable || attrs.onClick ? pressableAttrs() : {};
}
</script>

<!--
  One VCard, rounded lg, flat unless raised. The caller's other attributes go on it first. With
  no header and no actions the content sits straight in the card, padded by it; otherwise the
  header, the body and the actions each take the same inset, so their edges line up
-->
<template>
  <v-card
    v-bind="mergeProps($attrs, pressable())"
    class="fr-card"
    :class="[
      hasHeaderOrActions ? undefined : PADDINGS[props.padding],
      {
        'fr-card--selectable': props.selectable,
        'fr-card--selected': props.selected,
        'fr-card--accented': accentColor,
        'fr-card--fill': props.fill,
        'fr-card--sticky': props.sticky !== false,
        'fr-card--wrap-title': props.wrapTitle,
      },
    ]"
    :variant="vuetifyVariant"
    :elevation="props.floating ? 12 : props.raised ? 2 : undefined"
    :border="(props.bordered && !transparent) || props.selectable || props.selected || undefined"
    :color="vuetifyColor(props.color)"
    rounded="lg"
    :aria-pressed="props.selectable ? String(props.selected) : undefined"
    :style="cardStyle"
  >
    <span v-if="accentColor" class="fr-card__accent" :class="`text-${accentColor}`" />
    <v-card-item v-if="hasHeader" :class="HEADER_PADDINGS[props.padding]">
      <slot name="title">
        <div v-if="slots['title-end']" class="d-flex align-center flex-wrap ga-2">
          <v-card-title :tag="titleTag" :class="props.titleSize && TITLE_SIZES[props.titleSize]">
            {{ props.title }}
          </v-card-title>
          <slot name="title-end" />
        </div>
        <v-card-title
          v-else
          :tag="titleTag"
          :class="props.titleSize && TITLE_SIZES[props.titleSize]"
        >
          {{ props.title }}
        </v-card-title>
        <v-card-subtitle v-if="props.subtitle">{{ props.subtitle }}</v-card-subtitle>
      </slot>
      <template v-if="slots['header-end']" #append>
        <slot name="header-end" />
      </template>
    </v-card-item>
    <div
      v-if="hasHeaderOrActions && slots.default"
      class="fr-card__body"
      :class="[PADDINGS[props.padding], hasHeader && PADDINGS[props.padding] && 'pt-0']"
    >
      <slot />
    </div>
    <slot v-else-if="!hasHeaderOrActions" />
    <v-card-actions v-if="hasActions" :class="ACTIONS_PADDINGS[props.padding]">
      <fr-btn-context-provider variant="text">
        <slot name="actions-start" />
        <v-spacer />
        <slot name="actions" />
      </fr-btn-context-provider>
    </v-card-actions>
  </v-card>
</template>

<style src="../../styles/tokens.css"></style>
<style src="../../styles/patterns.css"></style>
<style src="../../styles/surfaces.css"></style>
<style>
/*
  The header's title has no margin at any heading level: Vuetify 4 leaves the browser's on an h2
  to h6, and FrCard's padding sets the header's spacing. A title in the default slot keeps its own
*/
@layer vuetify-components {
  .fr-card > .v-card-item .v-card-title {
    margin: 0;
  }
}

/*
  wrap-title: the header's title and subtitle wrap rather than end in an ellipsis. A word breaks
  only when it can't fit on a line by itself. In Vuetify's components layer, so a caller's utility classes still win
*/
@layer vuetify-components {
  .fr-card--wrap-title > .v-card-item :is(.v-card-title, .v-card-subtitle) {
    white-space: normal;
    overflow-wrap: break-word;
  }
}

/*
  Above the content scrolling under it. In Vuetify's components layer, so a caller's utility
  classes win. .v-card puts it ahead of VCard's own position, whichever loads first. fill is in
  patterns.css
*/
@layer vuetify-components {
  .v-card.fr-card--sticky {
    position: sticky;
    z-index: var(--fr-z-sticky);
  }
}

/*
  The content (or the body around it, under a header) takes the height the header and actions
  leave, and no more: in a card held to a height it scrolls
*/
.fr-card--fill
  > :not(.v-card-item, .v-card-actions, .fr-card__accent, .v-card__overlay, .v-card__underlay) {
  flex-grow: 1;
  min-height: 0;
  overflow-y: auto;
}

.fr-card--selectable {
  cursor: pointer;
}

.fr-card--selectable:hover,
.fr-card--selected {
  border-color: rgb(var(--v-theme-primary)) !important;
}
</style>

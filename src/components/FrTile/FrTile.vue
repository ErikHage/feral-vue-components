<script setup lang="ts">
import { computed, mergeProps, type PropType, useAttrs, type VNode } from 'vue';
import { VCard } from 'vuetify/components/VCard';
import { isColor, vuetifyColor } from '../../utils/colors';
import { pressableAttrs } from '../../utils/pressable';
import type { FrTileColor, FrTilePadding, FrTileVariant } from './types';

type RouteTo = InstanceType<typeof VCard>['$props']['to'];

// The caller's attributes are bound before the look, so the look wins over them
defineOptions({ name: 'FrTile', inheritAttrs: false });

// A small block filled with a colour that says something about it, such as a build's status, with
// its text in the contrasting colour. It brightens on hover when it is a link or a button
const props = defineProps({
  /** A tone, a hue, or a colour the app registered; neutral is the page's surface */
  color: {
    type: String as PropType<FrTileColor>,
    required: true,
    validator: (value: string) => isColor(value),
  },
  /** Makes the tile a link to this address */
  href: { type: String, default: undefined },
  /** Where an `href` opens; a new tab by default */
  target: { type: String, default: '_blank' },
  /** Makes the tile a router link to this route */
  to: { type: [String, Object] as PropType<RouteTo>, default: undefined },
  padding: {
    type: String as PropType<FrTilePadding>,
    default: 'x-small',
    validator: (value: string) =>
      ['none', 'xx-small', 'x-small', 'small', 'medium'].includes(value),
  },
  /** Filled in the colour, or tonal: a pale tint with its text in the colour, for a quiet tile */
  variant: {
    type: String as PropType<FrTileVariant>,
    default: 'filled',
    validator: (value: string) => ['filled', 'tonal'].includes(value),
  },
  /** Recedes behind the tiles around it, such as one not part of what is being followed */
  dimmed: { type: Boolean, default: false },
  /** A dashed edge, such as for something outside the usual flow */
  dashed: { type: Boolean, default: false },
  /** Hatched, such as for something waiting its turn */
  striped: { type: Boolean, default: false },
  /** Edged in yellow and black hazard tape, such as for something someone has claimed */
  taped: { type: Boolean, default: false },
  /** Takes a whole line of a wrapping row, such as a tile opened to show its detail */
  wide: { type: Boolean, default: false },
  /** Takes the full height of what holds it, such as a box of fixed size in a diagram */
  fill: { type: Boolean, default: false },
  /** Takes the spare width of a row of tiles ahead of those that do not, such as a running job */
  grow: { type: Boolean, default: false },
  /** The percentage of its row's width it takes, such as a bar sized by its value */
  share: { type: Number, default: undefined },
  /** What the colour means, read out before the content as the colour cannot be, such as Failed */
  statusLabel: { type: String, default: undefined },
});

defineSlots<{
  /** The tile's content */
  default?: () => VNode[];
}>();

const attrs = useAttrs();

const PADDINGS: Record<FrTilePadding, string | undefined> = {
  none: undefined,
  'xx-small': 'fr-tile--small',
  'x-small': 'pa-3',
  small: 'fr-tile--small',
  medium: 'pa-3',
};

const isLink = computed(() => props.href !== undefined || props.to !== undefined);

/** A button when clicking it does something and it is not a link */
function buttonAttrs() {
  return !isLink.value && attrs.onClick ? pressableAttrs() : {};
}

function isInteractive() {
  return isLink.value || Boolean(attrs.onClick);
}
</script>

<template>
  <v-card
    v-bind="mergeProps($attrs, buttonAttrs())"
    class="fr-tile"
    :class="[
      PADDINGS[props.padding],
      {
        'fr-tile--interactive': isInteractive(),
        'fr-tile--dimmed': props.dimmed,
        'fr-tile--dashed': props.dashed,
        'fr-tile--striped': props.striped,
        'fr-tile--taped': props.taped,
        'fr-tile--wide': props.wide,
        'fr-tile--fill': props.fill,
        'fr-tile--grow': props.grow,
      },
    ]"
    :style="props.share === undefined ? undefined : { width: `${props.share}%` }"
    :color="vuetifyColor(props.color)"
    :variant="props.variant === 'tonal' ? 'tonal' : 'flat'"
    rounded="lg"
    :href="props.href"
    :target="props.href ? props.target : undefined"
    :rel="props.href && props.target === '_blank' ? 'noopener noreferrer' : undefined"
    :to="props.to"
  >
    <span v-if="props.statusLabel" class="d-sr-only">{{ props.statusLabel }}</span>
    <slot />
  </v-card>
</template>

<style src="../../styles/tokens.css"></style>
<style>
/*
  In Vuetify's components layer, so a caller's utility classes (d-none, pa-2 ...) win. .v-card
  puts each rule ahead of VCard's own, whichever loads first
*/
@layer vuetify-components {
  .v-card.fr-tile {
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
    /* In the tile's text colour, so it shows on pale tiles and strong ones, in either theme */
    border: 1px solid color-mix(in srgb, currentColor 12%, transparent);
    transition: filter var(--fr-duration-slow);
  }

  .v-card.fr-tile--interactive:hover {
    filter: brightness(1.25);
  }

  .v-card.fr-tile--small {
    padding: 6px 8px 5px;
  }

  .v-card.fr-tile--dimmed {
    opacity: var(--fr-dimmed-opacity);
  }

  /* Edges are drawn in the tile's text colour, so they show on pale tiles as well as strong ones */
  .v-card.fr-tile--dashed {
    border-style: dashed;
    border-color: color-mix(in srgb, currentColor 65%, transparent);
  }

  .v-card.fr-tile--fill {
    height: 100%;
  }
}

/*
  Unlayered: these must beat the utility classes inside the tile, and FrInline grow's rule on
  the tiles in its row
*/

/* Secondary text stays in the tile's own contrasting colour, only a little softer, so it still reads at AA */
.fr-tile .text-medium-emphasis {
  color: inherit;
  opacity: 0.9;
}

/* Text buttons too, rather than the primary they take elsewhere, which would be lost on a coloured tile */
.fr-tile .v-btn--variant-text {
  color: inherit;
}

/* Hatching is drawn in the tile's text colour, so it shows on pale tiles as well as strong ones */
.fr-tile--striped::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(
    45deg,
    transparent 0 3px,
    color-mix(in srgb, currentColor 16%, transparent) 3px 6px
  );
}

/* Drawn as a masked border so it sits over the tile's edge without changing its size */
.fr-tile--taped::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
  padding: 3px;
  pointer-events: none;
  background: repeating-linear-gradient(45deg, rgb(var(--v-theme-warning)) 0 6px, #1f2024 6px 12px);
  mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: exclude;
}

/* Ahead of a row that shares its spare width evenly, such as FrInline grow */
.fr-tile.fr-tile--grow {
  flex: 100 1 0;
}

.fr-tile.fr-tile--wide {
  flex-basis: 100%;
  min-width: 0;
}
</style>

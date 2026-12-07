<script setup lang="ts">
import { computed, type PropType, useSlots, type VNode } from 'vue';
import { cssLength } from '../../utils/css-length';
import { FrImage } from '../FrImage';
import type { FrStampColor } from './types';

// The caller's attributes are bound before the look, so the look wins over them
defineOptions({ name: 'FrStamp', inheritAttrs: false });

// Large words set at a slight tilt inside a bordered, tinted frame, like a rubber stamp, such as
// EMBARGO across a wallboard
const props = defineProps({
  /** The stamp's words, such as Embargo; shown in capitals */
  text: { type: String, default: undefined },
  color: {
    type: String as PropType<FrStampColor>,
    default: 'danger',
    validator: (value: string) => ['danger', 'warning', 'success', 'info'].includes(value),
  },
  /** A picture to stamp across, such as a chart snapshot; the stamp sits over its middle */
  src: { type: String, default: undefined },
  /** Describes the picture for assistive technology; required with `src` */
  alt: { type: String, default: undefined },
  /** The widest the picture grows, in pixels or any CSS length; unset, it fills its space */
  width: { type: [Number, String], default: undefined },
});

defineSlots<{
  /** The stamp's words, in place of `text` */
  default?: () => VNode[];
}>();

const slots = useSlots();

const hasWords = computed(() => Boolean(props.text || slots.default));
const markClasses = computed(() => ['fr-stamp__mark', `fr-stamp__mark--${props.color}`]);
const frameStyle = computed(() =>
  props.width === undefined ? undefined : { maxWidth: cssLength(props.width) },
);
</script>

<!--
  Alone, the stamp is one inline-block span. Over a picture, a div holds the FrImage and the
  stamp in one grid cell, the stamp centred, and sizes the stamp to the picture's width. With no
  words there is no stamp: just the picture, or nothing
-->
<template>
  <div
    v-if="props.src !== undefined"
    v-bind="$attrs"
    class="fr-stamp fr-stamp--over"
    :style="frameStyle"
  >
    <!-- FrImage warns of a missing alt itself -->
    <fr-image :src="props.src" :alt="props.alt as string" class="fr-stamp__image" />
    <span v-if="hasWords" :class="markClasses">
      <slot>{{ props.text }}</slot>
    </span>
  </div>
  <span v-else-if="hasWords" v-bind="$attrs" class="fr-stamp" :class="markClasses">
    <slot>{{ props.text }}</slot>
  </span>
</template>

<style>
@layer vuetify-components {
  .fr-stamp--over {
    display: grid;
    /* Its width is the picture's, so the stamp can be sized to it */
    container-type: inline-size;
  }

  .fr-stamp--over > * {
    grid-area: 1 / 1;
  }

  .fr-stamp--over > .fr-stamp__mark {
    place-self: center;
    font-size: clamp(1rem, 12cqi, 4.5rem);
  }

  .fr-stamp__mark {
    --fr-stamp-color: var(--v-theme-error);

    display: inline-block;
    /* Shrinks with the window on a phone; over a picture, with the picture instead */
    font-size: clamp(2rem, 9vw, 4.5rem);
    /* Everything in em, so the frame scales with the words */
    padding: 0.28em 0.67em;
    transform: rotate(-8deg);
    font-weight: 900;
    line-height: 1.1;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    text-align: center;
    white-space: nowrap;
    color: rgb(var(--fr-stamp-color));
    /* A heavy outer ring and a thin inner one, like the frame of a rubber stamp */
    border: max(2px, 0.083em) solid rgb(var(--fr-stamp-color));
    border-radius: 0.17em;
    outline: max(1px, 0.028em) solid rgb(var(--fr-stamp-color));
    outline-offset: -0.2em;
    /* A tint over an opaque surface, so it reads the same over whatever it covers */
    background:
      linear-gradient(rgba(var(--fr-stamp-color), 0.1), rgba(var(--fr-stamp-color), 0.1)),
      rgb(var(--v-theme-surface));
    /* Speckles where the ink didn't take */
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -9 6.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    mask-size: 240px 240px;
  }

  .fr-stamp__mark--warning {
    --fr-stamp-color: var(--v-theme-warning);
  }

  .fr-stamp__mark--success {
    --fr-stamp-color: var(--v-theme-success);
  }

  .fr-stamp__mark--info {
    --fr-stamp-color: var(--v-theme-info);
  }
}
</style>

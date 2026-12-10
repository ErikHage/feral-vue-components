<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch, type PropType } from 'vue';
import { FrDialog } from '../FrDialog';
import { FrGrid } from '../FrGrid';
import { FrIconBtn } from '../FrIconBtn';
import { FrText } from '../FrText';
import { VImg } from 'vuetify/components/VImg';
import { VTooltip } from 'vuetify/components/VTooltip';
import type { FrImageGalleryImage } from './types';
import { useFrLabels } from '../FrLabelsProvider/labels';

// Two roots, the grid and the dialog, so the caller's attributes are bound onto the grid by hand
defineOptions({ name: 'FrImageGallery', inheritAttrs: false });

const labels = useFrLabels();

const props = defineProps({
  /** The photos, in order. Each caption is the photo's alt text, tooltip and caption */
  images: { type: Array as PropType<FrImageGalleryImage[]>, required: true },
  /** Names the gallery for assistive technology, and titles the dialog */
  label: { type: String, required: true },
  /** The narrowest a thumbnail may be, in px: as many columns fit as are at least this wide */
  minThumbWidth: { type: Number, default: 160 },
  /** Width over height: thumbnails are cropped to it. The open photo is shown whole */
  aspectRatio: { type: Number, default: 1 },
});

// At most 70% of the window's height, and less on a short window, so the title, caption and
// buttons fit beside the photo without the dialog scrolling
const PHOTO_HEIGHT = 'min(70vh, calc(100dvh - 220px))';

const open = ref(false);
const index = ref(0);

const current = computed<FrImageGalleryImage | undefined>(() => props.images[index.value]);
const count = computed(() => props.images.length);
const position = computed(() => labels.value.imageGallery.position(index.value + 1, count.value));
// Read out when the photo changes, in place of the caption and count that are shown
const announcement = ref('');

function show(at: number) {
  index.value = at;
  announcement.value = '';
  open.value = true;
}

/** Moves by `by` photos, wrapping at both ends */
function step(by: number) {
  index.value = (index.value + by + count.value) % count.value;
  announcement.value = `${current.value!.caption}, ${position.value}`;
}

function onKeydown(event: KeyboardEvent) {
  if (count.value < 2) {
    return;
  }
  const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (by !== undefined) {
    event.preventDefault();
    step(by);
  }
}

// On the document while open, not on the dialog: focus moves into the dialog only once it has
// finished opening, and a key pressed before that would be lost
watch(open, (isOpen) => {
  if (isOpen) {
    document.addEventListener('keydown', onKeydown);
  } else {
    document.removeEventListener('keydown', onKeydown);
  }
});
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown));

/**
 * The tooltip's props, without the description it adds: the caption already names the button,
 * so it would be read out twice. Hence VTooltip rather than FrTooltip, which describes the button
 */
function activatorProps(tooltipProps: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(tooltipProps).filter(([name]) => name !== 'aria-describedby'),
  );
}
</script>

<!--
  An FrGrid list of thumbnail buttons, each named by its caption and showing it in a VTooltip,
  and an FrDialog that shows the picked photo. Opened without an activator, the dialog hands focus
  back to the thumbnail that opened it. The caller's attributes land on the grid
-->
<template>
  <fr-grid
    v-bind="$attrs"
    class="fr-image-gallery"
    role="list"
    :aria-label="props.label"
    :min-item-width="props.minThumbWidth"
  >
    <div v-for="(image, at) in props.images" :key="at" role="listitem">
      <v-tooltip :text="image.caption" location="bottom">
        <template #activator="{ props: tooltipProps }">
          <button
            v-bind="activatorProps(tooltipProps)"
            type="button"
            class="fr-image-gallery__thumb"
            :aria-label="image.caption"
            @click="show(at)"
          >
            <v-img :src="image.src" :alt="image.caption" :aspect-ratio="props.aspectRatio" cover />
          </button>
        </template>
      </v-tooltip>
    </div>
  </fr-grid>

  <fr-dialog v-model="open" :title="props.label" size="large" closable>
    <figure v-if="current" class="fr-image-gallery__figure">
      <v-img :src="current.src" :alt="current.caption" :max-height="PHOTO_HEIGHT" />
      <fr-text as="figcaption" class="mt-3">{{ current.caption }}</fr-text>
    </figure>
    <div v-if="count > 1" class="fr-image-gallery__controls d-flex align-center mt-2">
      <fr-icon-btn
        class="fr-image-gallery__previous"
        icon="$prev"
        :label="labels.imageGallery.previous"
        @click="step(-1)"
      />
      <fr-text as="span" class="flex-grow-1" align="center" muted tabular>{{ position }}</fr-text>
      <fr-icon-btn
        class="fr-image-gallery__next"
        icon="$next"
        :label="labels.imageGallery.next"
        @click="step(1)"
      />
    </div>
    <div class="d-sr-only" aria-live="polite">{{ announcement }}</div>
  </fr-dialog>
</template>

<!--
  In Vuetify's components layer, so a caller's utility classes win. The thumbnail is a bare
  button: no border, padding or background of its own, only the photo, rounded lg, with the
  primary colour around it while it has keyboard focus
-->
<style src="../../styles/patterns.css"></style>
<style src="../../styles/tokens.css"></style>
<style>
@layer vuetify-components {
  .fr-image-gallery__thumb {
    display: block;
    width: 100%;
    border-radius: var(--fr-radius-medium);
    overflow: hidden;
  }

  .fr-image-gallery__thumb:hover {
    filter: brightness(1.08);
  }

  .fr-image-gallery__thumb:focus-visible {
    outline: var(--fr-focus-ring-width) solid rgb(var(--v-theme-primary));
    outline-offset: 2px;
  }

  .fr-image-gallery__figure {
    margin: 0;
  }
}
</style>

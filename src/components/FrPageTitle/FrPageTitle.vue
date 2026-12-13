<script setup lang="ts">
import type { VNode } from 'vue';

defineOptions({ name: 'FrPageTitle' });

const props = defineProps({
  /** The page's title */
  title: { type: String, required: true },
  /** A line under the title that gives it context, in a quieter style */
  subtitle: { type: String, default: undefined },
  /** The title's element: an h1 unless the page has one already */
  tag: { type: String, default: 'h1' },
});

defineSlots<{
  /** Replaces the subtitle prop: a line under the title */
  subtitle?: () => VNode[];
  /** Buttons beside the title, on the right; they wrap below it when there isn't room */
  actions?: () => VNode[];
}>();
</script>

<!--
  A page's title, with its actions on the right, as vigilant-harvest-app's PageTitle lays them
  out. The caller's attributes land on the outer div. Given a subtitle, the title and the subtitle
  stack in one block, and the actions sit beside that block
-->
<template>
  <div class="fr-page-title d-flex align-center flex-wrap ga-3">
    <div v-if="props.subtitle != null || $slots.subtitle" class="fr-page-title__heading">
      <component :is="props.tag" class="fr-page-title__title">{{ props.title }}</component>
      <p class="fr-page-title__subtitle text-body-medium text-medium-emphasis">
        <slot name="subtitle">{{ props.subtitle }}</slot>
      </p>
    </div>
    <component :is="props.tag" v-else class="fr-page-title__title">{{ props.title }}</component>
    <div v-if="$slots.actions" class="fr-page-title__actions d-flex flex-wrap ga-3 ms-auto">
      <slot name="actions" />
    </div>
  </div>
</template>

<style>
/* Bold, and scaled with the window: never too small to read on a phone or too big on a wide
   screen. The margin is reset because Vuetify 4 no longer resets a heading's */
.fr-page-title__title {
  margin: 0;
  font-size: clamp(1.25rem, 2vw, 2rem);
  font-weight: bold;
  line-height: 1.2;
}

.fr-page-title__subtitle {
  margin: 4px 0 0;
}
</style>

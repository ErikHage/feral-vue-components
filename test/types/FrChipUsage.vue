<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrChip's own
  props, its remove event and its default slot on an imported FrChip. GlobalComponentsUsage.vue
  covers the global registration
-->
<script setup lang="ts">
import { FrChip, type FrChipColor, type FrChipSize, type FrChipVariant } from '../../src';

const color: FrChipColor = 'danger';
const size: FrChipSize = 'tag';
const variant: FrChipVariant = 'filled';

function onRemove(event: MouseEvent) {
  return event.target;
}
</script>

<template>
  <fr-chip
    label="Tomato"
    :color="color"
    :size="size"
    :variant="variant"
    square
    icon="mdi-sprout"
    href="https://example.com"
    target="_blank"
    removable
    disabled
    @remove="onRemove"
  />
  <fr-chip :label="3" color="green">Basil <strong>!</strong></fr-chip>

  <!-- @vue-expect-error flat is Vuetify's name: a chip is filled -->
  <fr-chip variant="flat" />
  <!-- @vue-expect-error x-large is not a chip size -->
  <fr-chip size="x-large" />
  <!-- @vue-expect-error removable is a boolean -->
  <fr-chip removable="yes" />
</template>

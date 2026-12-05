<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrAvatar's own
  props on an imported FrAvatar. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrAvatar, type FrAvatarColor, type FrAvatarSize } from '../../src';

const color: FrAvatarColor = 'neutral';
const size: FrAvatarSize = '8';
</script>

<template>
  <fr-avatar image="/plot.png" alt="Plot" :size="40" :color="color" square />
  <fr-avatar icon="mdi-sprout" :icon-size="18" size="x-large" color="my-brand" />
  <fr-avatar :text="7" :size="size">EH</fr-avatar>

  <!-- @vue-expect-error size is pixels or a named size -->
  <fr-avatar size="huge" />
  <!-- @vue-expect-error square is a boolean -->
  <fr-avatar square="yes" />
</template>

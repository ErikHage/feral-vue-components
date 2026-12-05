<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrBadge's own
  props on an imported FrBadge. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrBadge, type FrBadgeColor } from '../../src';

const color: FrBadgeColor = 'primary';
</script>

<template>
  <fr-badge :content="120" :max="99" :color="color" label="120 unread" pulse>Inbox</fr-badge>
  <fr-badge content="new" hidden />
  <fr-badge dot color="my-brand"><span>Inbox</span></fr-badge>

  <!-- @vue-expect-error content is a number or a string -->
  <fr-badge :content="{ count: 3 }" />
  <!-- @vue-expect-error max is a number -->
  <fr-badge :content="120" max="99" />
  <!-- @vue-expect-error pulse is a boolean -->
  <fr-badge pulse="yes" />
</template>

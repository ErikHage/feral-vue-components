<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrButtonGroup's
  own props, with `label` required. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrBtn, FrButtonGroup } from '../../src';
</script>

<template>
  <fr-button-group label="Session actions" full-width size="large">
    <fr-btn label="Reset" color="neutral" />
    <fr-btn label="Suspend" color="danger" />
  </fr-button-group>
  <fr-button-group label="Ticket">
    <fr-btn label="Sell" />
  </fr-button-group>

  <!-- @vue-expect-error label is required: it names the group -->
  <fr-button-group><fr-btn label="Sell" /></fr-button-group>
  <!-- @vue-expect-error a button group's size is large or unset -->
  <fr-button-group label="Ticket" size="x-small" />
  <!-- @vue-expect-error full-width is a switch, not text -->
  <fr-button-group label="Ticket" :full-width="'yes'" />
</template>

<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrBtn's own
  props and slots on an imported FrBtn. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrBtn, type FrBtnColor, type FrBtnSize, type FrBtnVariant } from '../../src';

const color: FrBtnColor = 'danger';
const size: FrBtnSize = 'small';
const variant: FrBtnVariant = 'tonal';
</script>

<template>
  <fr-btn
    label="Save"
    :color="color"
    :size="size"
    :variant="variant"
    flat
    icon="mdi-content-save"
    icon-position="end"
    loading
    disabled
    full-width
    field-height
    align="start"
    :badge="3"
    :badge-max="99"
    badge-color="info"
    badge-label="unread"
    href="https://example.com"
    target="_blank"
    :to="{ name: 'home' }"
    type="submit"
    @click="() => {}"
  >
    Save <strong>now</strong>
  </fr-btn>
  <fr-btn aria-label="Sprout"><template #icon>🌱</template></fr-btn>
  <fr-btn :badge="true" label="Inbox" />
  <fr-btn label="Cherokee Purple" align="start" wrap />

  <!-- @vue-expect-error error is Vuetify's name: a button is danger -->
  <fr-btn color="error" />
  <!-- @vue-expect-error outlined is not a button variant -->
  <fr-btn variant="outlined" />
  <!-- @vue-expect-error wrap is a switch -->
  <fr-btn label="Go" wrap="normal" />
  <!-- @vue-expect-error icon-position is start or end -->
  <fr-btn icon-position="left" />
</template>

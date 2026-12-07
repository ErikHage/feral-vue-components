<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrScrollArea's
  props on an imported FrScrollArea. GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrScrollArea } from '../../src';
</script>

<template>
  <fr-scroll-area :max-height="320" label="Payload"><pre>{}</pre></fr-scroll-area>
  <fr-scroll-area height="calc(100vh - 200px)" class="pa-2">Conversation</fr-scroll-area>

  <!-- @vue-expect-error a scroll area's max-height is a length -->
  <fr-scroll-area :max-height="true" />
  <!-- @vue-expect-error a scroll area's label is a string -->
  <fr-scroll-area :label="1" />
</template>

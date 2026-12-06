<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove an imported FrCodeBlock takes
  its own props and the <pre>'s attributes. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import { FrCodeBlock } from '../../src';
</script>

<template>
  <fr-code-block id="example" class="mb-4">npm install @feral-auth/vue-components</fr-code-block>
  <fr-code-block :max-height="240" label="Request body" copyable>{}</fr-code-block>
  <fr-code-block max-height="50vh">{}</fr-code-block>

  <!-- @vue-expect-error copyable is a switch, not the text to copy -->
  <fr-code-block copyable="npm test">npm test</fr-code-block>
  <!-- @vue-expect-error a code block's label is text -->
  <fr-code-block :label="3" />
  <!-- @vue-expect-error max-height is a number of pixels or a CSS length -->
  <fr-code-block :max-height="true" />
</template>

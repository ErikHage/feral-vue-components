<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrAppFrame's
  props and slots on an imported FrAppFrame. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import { FrAppFrame, type FrAppFrameProps } from '../../src';

const props: FrAppFrameProps = { title: 'Feral', subtitle: 'Authentication' };
</script>

<template>
  <fr-app-frame title="Feral">View</fr-app-frame>
  <fr-app-frame v-bind="props" storage-prefix="feral-authentication">
    <template #toolbar>Help</template>
    <template #default>View</template>
  </fr-app-frame>

  <!-- @vue-expect-error title is required -->
  <fr-app-frame />
  <!-- @vue-expect-error storage-prefix is a string -->
  <fr-app-frame title="Feral" :storage-prefix="true" />
  <fr-app-frame title="Feral">
    <!-- @vue-expect-error it has no footer slot -->
    <template #footer>Footer</template>
  </fr-app-frame>
</template>

<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get
  FrConfirmationDialog's props, v-model, events and slots on an imported FrConfirmationDialog.
  GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrBtn, FrConfirmationDialog } from '../../src';

const open = ref(false);
</script>

<template>
  <fr-confirmation-dialog
    id="delete-map"
    v-model="open"
    title="Delete the map?"
    subtitle="Garden"
    message="Its beds go with it."
    confirm-text="Delete"
    cancel-text="Keep"
    confirm-color="danger"
    :confirm-disabled="false"
    :confirm-loading="false"
    :auto-close="false"
    size="md"
    @confirm="open = false"
    @cancel="() => {}"
  >
    <template #activator="{ props, isActive }">
      <fr-btn v-bind="props" :text="isActive ? 'Open' : 'Delete'" />
    </template>
    Body
  </fr-confirmation-dialog>

  <!-- @vue-expect-error title is required -->
  <fr-confirmation-dialog message="No question" />
  <!-- @vue-expect-error size is small, medium, large, x-large or auto -->
  <fr-confirmation-dialog title="Sure?" size="huge" />
  <!-- @vue-expect-error auto-close is a boolean -->
  <fr-confirmation-dialog title="Sure?" :auto-close="'yes'" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const log = ref<string[]>([]);
const deleting = ref(false);
const open = ref(false);

function note(what: string) {
  log.value = [what, ...log.value].slice(0, 5);
}

// Pretends to delete for a second, with auto-close off, then closes it
function remove() {
  note('confirm');
  deleting.value = true;
  setTimeout(() => {
    deleting.value = false;
    open.value = false;
  }, 1000);
}
</script>

<template>
  <h2 class="text-headline-small mb-4">FrConfirmationDialog</h2>
  <p class="text-medium-emphasis mb-6">
    An <code>FrDialog</code> that asks one question: a required <code>title</code>, a
    <code>message</code> (or the default slot), Cancel and a confirm button. <code>size</code> is sm
    by default. <code>confirm</code> closes it unless <code>auto-close</code> is off;
    <code>cancel</code> fires once for Cancel, the close button, Esc or a click outside.
  </p>
  <div class="d-flex flex-wrap ga-4 mb-6">
    <fr-confirmation-dialog
      title="Archive the planting?"
      message="You can restore it later."
      confirm-text="Archive"
      @confirm="note('confirm')"
      @cancel="note('cancel')"
    >
      <template #activator="{ props }">
        <fr-btn v-bind="props" variant="tonal" label="Auto-close" />
      </template>
    </fr-confirmation-dialog>

    <fr-confirmation-dialog
      v-model="open"
      title="Delete the map?"
      subtitle="Garden"
      confirm-text="Delete"
      confirm-color="danger"
      :auto-close="false"
      :confirm-loading="deleting"
      @confirm="remove"
      @cancel="note('cancel')"
    >
      <template #activator="{ props }">
        <fr-btn v-bind="props" color="danger" label="Delete, with loading" />
      </template>
      Its <strong>beds and plantings</strong> go with it. This can't be undone.
    </fr-confirmation-dialog>
  </div>
  <p>Events, newest first: {{ log.join(', ') || 'none yet' }}</p>
</template>

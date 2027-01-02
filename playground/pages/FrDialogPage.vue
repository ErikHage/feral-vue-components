<script setup lang="ts">
import { ref } from 'vue';

const editing = ref(false);
const plantId = ref<number | null>(1);
const saved = ref('nothing yet');
const saving = ref(false);
const picking = ref(false);
const search = ref('');
const closes = ref(0);
const scrolled = ref(false);
const presses = ref({ confirm: 0, cancel: 0, close: 0 });
const plants = [
  { plantId: 1, friendlyName: 'Tomato' },
  { plantId: 2, friendlyName: 'Basil' },
];

// Pretends to save for a second, so the dialog shows its loading lock
function save() {
  saving.value = true;
  setTimeout(() => {
    saved.value = plants.find((p) => p.plantId === plantId.value)?.friendlyName ?? 'none';
    saving.value = false;
    editing.value = false;
  }, 1000);
}
</script>

<template>
  <h2 class="text-headline-small mb-4">FrDialog</h2>
  <p class="text-medium-emphasis mb-6">
    Wraps <code>VDialog</code>, laid out as a card: <code>title</code>, <code>subtitle</code> (or
    the <code>title</code> slot) and a <code>closable</code> button in the header, a fixed
    <code>header</code> slot, the default slot as the body, and at the bottom
    <code>actions-start</code> on the left, <code>actions</code> and the Cancel and confirm buttons
    <code>confirm-text</code> builds on the right. <code>size</code> is sm (420px), md (560px, the
    default), lg (800px), xl (1140px) or auto. Closed {{ closes }} times.
  </p>
  <div class="d-flex flex-wrap ga-4">
    <fr-dialog
      v-model="editing"
      title="Edit planting"
      subtitle="Bed 3"
      closable
      persistent
      dividers
      confirm-text="Save"
      :confirm-loading="saving"
      @confirm="save"
      @close="closes++"
    >
      <template #activator="{ props }">
        <fr-btn v-bind="props" color="primary" :label="`Edit planting (saved: ${saved})`" />
      </template>
      <template #actions-start>
        <fr-btn color="danger" label="Delete" :disabled="saving" />
      </template>
      <fr-autocomplete
        v-model="plantId"
        :items="plants"
        item-title="friendlyName"
        item-value="plantId"
        label="Plant"
      />
    </fr-dialog>

    <fr-dialog title="No v-model" closable>
      <template #activator="{ props }"><fr-btn v-bind="props" label="Activator only" /></template>
      Opened by its activator, closed by its close button or by clicking outside.
    </fr-dialog>

    <fr-dialog
      v-for="size in ['small', 'medium', 'large', 'x-large', 'auto'] as const"
      :key="size"
      :size="size"
      :title="`size=&quot;${size}&quot;`"
      closable
    >
      <template #activator="{ props }"
        ><fr-btn v-bind="props" variant="tonal" :label="size"
      /></template>
      A {{ size }} dialog.
    </fr-dialog>

    <fr-dialog
      title="Scrollable"
      subtitle="The header and actions stay put"
      scrollable
      dividers
      closable
    >
      <template #activator="{ props }"
        ><fr-btn v-bind="props" variant="tonal" label="Scrollable"
      /></template>
      <p v-for="n in 40" :key="n">Line {{ n }} of a long body.</p>
      <template #actions><fr-btn label="Done" /></template>
    </fr-dialog>

    <fr-btn variant="tonal" label="Opened by v-model" @click="picking = true" />
    <fr-dialog v-model="picking" title="Pick a plant" closable dividers scrollable>
      <template #header>
        <fr-text-field v-model="search" label="Search" />
      </template>
      <p v-for="n in 20" :key="n">Plant {{ n }} {{ search }}</p>
      <template #actions><fr-btn label="Done" @click="picking = false" /></template>
    </fr-dialog>
  </div>

  <h3 class="text-title-large mt-8 mb-2">On a scrolled page</h3>
  <p class="text-medium-emphasis mb-4">
    Scroll down to the button and open the dialog. The page stays where it is, and each button takes
    its own taps. Check it in Safari on an iPhone, where a dialog once took them in the wrong place.
  </p>
  <div class="d-flex flex-column justify-space-between" style="height: 250vh">
    <span v-for="n in 20" :key="n" class="text-medium-emphasis">Row {{ n }}</span>
  </div>
  <div class="d-flex flex-wrap align-center ga-4 my-4">
    <fr-btn color="primary" label="Open on a scrolled page" @click="scrolled = true" />
    <span>
      Confirm {{ presses.confirm }}, Cancel {{ presses.cancel }}, closed {{ presses.close }}
    </span>
  </div>
  <div style="height: 100vh" />
  <fr-dialog
    v-model="scrolled"
    title="Retire the bed?"
    closable
    confirm-text="Retire"
    confirm-color="danger"
    @confirm="
      presses.confirm++;
      scrolled = false;
    "
    @cancel="presses.cancel++"
    @close="presses.close++"
  >
    Confirm, Cancel and the close button each count what they do, beside the button that opened
    this.
  </fr-dialog>
</template>

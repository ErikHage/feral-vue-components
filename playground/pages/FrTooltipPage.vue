<script setup lang="ts">
import { ref } from 'vue';

const rail = ref(true);
const note = ref('Sown 12 March');
const pinned = ref(false);
const anchor = ref<HTMLElement>();
</script>

<template>
  <h2 class="text-headline-small mb-4">FrTooltip</h2>
  <p class="text-medium-emphasis mb-6">
    A hint over what it wraps, shown on hover and on focus inside it: the <code>text</code> prop, or
    the <code>content</code> slot.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Text, on the right, disabled unless the rail is shown</h3>
      <fr-toggle v-model="rail" label="Rail shown" hide-details />
      <fr-tooltip text="Plantings" location="right" :disabled="!rail">
        <fr-icon-btn id="nav" icon="mdi-sprout" label="Plantings" />
      </fr-tooltip>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">The content slot, on top (the default)</h3>
      <fr-tooltip>
        <fr-btn id="copy" icon="mdi-content-copy" label="Copy link" />
        <template #content>
          <span id="rich">Copy to clipboard: <kbd>ctrl</kbd>+<kbd>c</kbd></span>
        </template>
      </fr-tooltip>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Plain text wrapped, below: nothing inside takes focus</h3>
      <fr-tooltip text="The whole of a long name" location="bottom">
        <span id="plain">A long na…</span>
      </fr-tooltip>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Opened from code over a target, as the garden map does</h3>
      <div class="d-flex align-center ga-3">
        <fr-toggle v-model="pinned" label="Show the card" hide-details />
        <div id="anchor" ref="anchor" class="border-md border-dashed pa-2">Bed 3</div>
      </div>
      <fr-tooltip
        v-model="pinned"
        :target="anchor"
        :open-on-hover="false"
        :open-on-click="false"
        :open-on-focus="false"
      >
        <template #content>
          <div id="card"><strong>Bed 3</strong><br />Tomatoes, sown 12 March</div>
        </template>
      </fr-tooltip>
    </fr-col>
    <fr-col cols="12">
      <h3 class="text-body-large mb-2">
        The v-fr-tooltip directive: text, { text, location }, and no text for no tooltip
      </h3>
      <div class="d-flex flex-wrap align-center ga-3">
        <fr-chip id="directive-text" v-fr-tooltip="note" label="Tomato" />
        <fr-chip
          id="directive-left"
          v-fr-tooltip="{ text: 'Shown on the left', location: 'left' }"
          label="Basil"
        />
        <fr-chip id="directive-none" v-fr-tooltip="''" label="Leek (no tooltip)" />
        <fr-text-field v-model="note" label="Tomato's tooltip" width="240" />
      </div>
    </fr-col>
  </fr-row>
</template>

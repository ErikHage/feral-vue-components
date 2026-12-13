<script setup lang="ts">
import { ref } from 'vue';

const clicks = ref(0);
const loading = ref(false);
const unread = ref(3);
const schedules = ['Sweet Pepper Schedule', 'Fertilization', 'Watering'];

function load() {
  loading.value = true;
  setTimeout(() => (loading.value = false), 1500);
}
</script>

<template>
  <h2 class="text-headline-small mb-4">FrBtn</h2>
  <p class="text-medium-emphasis mb-6">
    A button in the feral look: primary, filled and raised, rounded <code>lg</code>, unless
    <code>color</code>, <code>variant</code>, <code>flat</code> or <code>size</code> say otherwise.
    In an FrCard's or FrDialog's actions it is a text button unless <code>variant</code> is set.
  </p>
  <h3 class="text-body-large mb-2">Colours</h3>
  <div class="d-flex flex-wrap align-center ga-4 mb-6">
    <fr-btn id="btn-default" label="Default" />
    <fr-btn
      v-for="color in ['neutral', 'success', 'info', 'warning', 'danger']"
      :id="`btn-${color}`"
      :key="color"
      :color="color"
      :label="color"
    />
    <div class="bg-primary pa-2 rounded-lg">
      <fr-btn id="btn-contrast" color="contrast" variant="tonal" label="Contrast on primary" />
    </div>
  </div>
  <h3 class="text-body-large mb-2">Variants, flat and sizes</h3>
  <div class="d-flex flex-wrap align-center ga-4 mb-6">
    <fr-btn id="btn-flat" flat label="Flat" />
    <fr-btn id="btn-tonal" variant="tonal" label="Tonal" />
    <fr-btn id="btn-text" variant="text" label="Text" />
    <fr-btn id="btn-text-neutral" variant="text" color="neutral" label="Neutral text" />
    <fr-btn size="x-small" label="x-small" />
    <fr-btn size="small" label="small" />
    <fr-btn size="large" label="large" />
  </div>
  <h3 class="text-body-large mb-2">Icons, slots, loading, links</h3>
  <div class="d-flex flex-wrap align-center ga-4 mb-6">
    <fr-btn id="btn-icon-start" icon="mdi-content-save" label="Save" />
    <fr-btn id="btn-icon-end" icon="mdi-chevron-right" icon-position="end" label="Next" />
    <fr-btn color="success" @click="clicks++">
      Default slot: <strong class="ml-1">{{ clicks }} clicks</strong>
    </fr-btn>
    <fr-btn id="btn-icon-only" icon="mdi-sprout" aria-label="Sprout" />
    <fr-btn id="btn-loading" :loading="loading" label="Loading" @click="load" />
    <fr-btn disabled label="Disabled" />
    <fr-btn id="btn-link" href="https://vuetifyjs.com" target="_blank" label="A link" />
    <fr-btn to="/fr-card" variant="tonal" label="To FrCard" />
  </div>
  <h3 class="text-body-large mb-2">Badges</h3>
  <div class="d-flex flex-wrap align-center ga-6 mb-6">
    <fr-btn
      id="btn-badge"
      icon="mdi-bell-outline"
      aria-label="Notifications"
      :badge="unread"
      :badge-max="99"
      badge-label="unread"
      color="neutral"
      variant="tonal"
    />
    <fr-btn id="btn-badge-dot" label="Inbox" :badge="true" />
    <fr-btn id="btn-badge-max" label="Many" :badge="120" :badge-max="99" badge-color="info" />
    <fr-btn label="One more" variant="text" @click="unread++" />
    <fr-btn label="Read all (0 hides it)" variant="text" @click="unread = 0" />
  </div>
  <h3 class="text-body-large mb-2">full-width, align start, wrap, field-height</h3>
  <div style="max-width: 320px" class="mb-4">
    <fr-btn id="btn-full" full-width label="Full width" />
    <fr-btn
      id="btn-start"
      class="mt-2"
      full-width
      align="start"
      variant="tonal"
      icon="mdi-sprout"
      label="A long choice that lines up at the start and ends in an ellipsis"
    />
    <fr-btn
      id="btn-start-wrap"
      class="mt-2"
      full-width
      align="start"
      wrap
      variant="tonal"
      icon="mdi-sprout"
      label="With wrap, a long choice wraps onto more lines and the button grows taller"
    />
    <fr-btn
      id="btn-wrap"
      class="mt-2"
      wrap
      label="With wrap, centred text wraps too, as in a narrow table cell"
    />
  </div>
  <p class="text-body-medium text-medium-emphasis mb-2">
    <code>wrap</code> in an auto-width table column, 240px wide: a word breaks only when it can't
    fit on a line by itself, so the column stays as wide as its longest word.
  </p>
  <div style="max-width: 240px" class="mb-6">
    <fr-table id="btn-wrap-table" label="Schedules">
      <template #head>
        <th>Schedule</th>
        <th>Plants</th>
      </template>
      <tbody>
        <tr v-for="name in schedules" :key="name">
          <td><fr-btn variant="text" align="start" wrap :label="name" /></td>
          <td>Tomato, Basil, Sweet Pepper</td>
        </tr>
      </tbody>
    </fr-table>
  </div>
  <div class="d-flex align-start ga-4">
    <fr-text-field label="Search" placeholder="Tomato" width="240" />
    <fr-btn id="btn-field" field-height icon="mdi-magnify" label="Search" />
    <fr-btn id="btn-field-badge" field-height :badge="2" variant="tonal" label="Filters" />
  </div>
</template>

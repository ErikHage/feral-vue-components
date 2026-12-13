<script setup lang="ts">
import { ref } from 'vue';

const picked = ref('basil');
const starred = ref(false);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrCard</h2>
  <p class="text-medium-emphasis mb-6">
    A surface that groups related content: flat, rounded <code>lg</code>, its content inset 24px
    unless <code>padding</code> says otherwise. The header, body and actions share the inset, so
    their edges line up. Buttons in <code>actions</code> are text buttons unless they say otherwise.
    Cards one after another space themselves 12px apart.
  </p>
  <h3 class="text-body-large mb-2">tonal, transparent, bordered, raised and floating</h3>
  <fr-grid :min-item-width="220" class="mb-6">
    <fr-card id="card-flat" title="Flat" subtitle="The default">Content inset 24px.</fr-card>
    <fr-card id="card-raised" title="Raised" raised>A shadow lifts it off the page.</fr-card>
    <fr-card id="card-bordered" title="Bordered" bordered>A thin border.</fr-card>
    <fr-card id="card-tonal" title="Tonal" tonal>A tinted surface.</fr-card>
    <fr-card id="card-outlined" title="Transparent and bordered" transparent bordered
      >See-through.</fr-card
    >
    <fr-card id="card-floating" title="Floating" floating>A deep shadow.</fr-card>
    <fr-card id="card-color" title="Coloured" color="success" tonal> A tone or a hue. </fr-card>
  </fr-grid>
  <h3 class="text-body-large mb-2">Header slots, headings and actions</h3>
  <fr-grid :min-item-width="300" class="mb-6">
    <fr-card id="card-header" title="Active sessions" :heading-level="3" bordered>
      <template #title-end><fr-chip label="3" size="small" color="info" /></template>
      <template #header-end>
        <fr-icon-btn
          :icon="starred ? 'mdi-star' : 'mdi-star-outline'"
          :label="starred ? 'Unstar' : 'Star'"
          @click="starred = !starred"
        />
      </template>
      title-end sits beside the heading; header-end at the far end.
      <template #actions-start><fr-btn color="danger" label="Revoke all" /></template>
      <template #actions>
        <fr-btn color="neutral" label="Cancel" />
        <fr-btn label="Save" />
      </template>
    </fr-card>
    <fr-card id="card-nested" title="Plot" bordered>
      <fr-card id="card-inner" title="A card within a card" title-size="small" tonal>
        <code>title-size="small"</code> for a section of what the outer card holds.
      </fr-card>
    </fr-card>
  </fr-grid>
  <h3 class="text-body-large mb-2">Padding</h3>
  <fr-grid :min-item-width="200" class="mb-6">
    <fr-card
      v-for="padding in ['none', 'small', 'medium', 'large'] as const"
      :id="`card-padding-${padding}`"
      :key="padding"
      :padding="padding"
      bordered
    >
      <div class="bg-surface-variant">padding {{ padding }}</div>
    </fr-card>
  </fr-grid>
  <h3 class="text-body-large mb-2">selectable, accent, width</h3>
  <div class="d-flex flex-wrap ga-4 mb-6">
    <fr-card
      v-for="plant in ['tomato', 'basil', 'squash']"
      :id="`card-${plant}`"
      :key="plant"
      :title="plant"
      selectable
      :selected="picked === plant"
      :width="180"
      @click="picked = plant"
    >
      Click or press Enter.
    </fr-card>
  </div>
  <p id="card-picked" class="text-body-medium mb-4">Picked: {{ picked }}</p>
  <fr-card id="card-accent" title="Ticket 4021" accent="danger" bordered class="mb-2">
    A coloured edge down its start side, such as a ticket's priority.
  </fr-card>
  <fr-card id="card-accent-hue" title="Ticket 4022" accent="amber" bordered>
    Cards stacked one after another are 12px apart.
  </fr-card>
  <h3 class="text-body-large mt-6 mb-2">wrap-title</h3>
  <fr-grid :min-item-width="220" class="mb-6">
    <fr-card
      id="card-truncated"
      title="Cherokee Purple heirloom tomato, bed 4"
      subtitle="Sown March 14, transplanted April 20, first harvest July"
      bordered
      style="max-width: 260px"
    >
      By default the title and subtitle end in an ellipsis.
    </fr-card>
    <fr-card
      id="card-wrap-title"
      title="Cherokee Purple heirloom tomato, bed 4"
      subtitle="Sown March 14, transplanted April 20, first harvest July"
      wrap-title
      bordered
      style="max-width: 260px"
    >
      With wrap-title they wrap onto more lines.
    </fr-card>
  </fr-grid>
  <h3 class="text-body-large mt-6 mb-2">fill, and sticky</h3>
  <fr-grid :min-item-width="220" class="mb-6">
    <fr-card id="card-fill" title="Held at 160px" fill bordered style="height: 160px">
      <p v-for="n in 8" :key="n">Line {{ n }} of a long body that scrolls within the card.</p>
    </fr-card>
    <div style="height: 200px; overflow-y: auto" class="border rounded-lg">
      <fr-card id="card-sticky" sticky padding="small" tonal>Sticky filters</fr-card>
      <p v-for="n in 20" :key="n" class="px-4">Row {{ n }}</p>
    </div>
  </fr-grid>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const pinned = ref(['Build 41']);
const builds = [
  { name: 'Build 39', color: 'danger', status: 'Failed' },
  { name: 'Build 40', color: 'success', status: 'Passed' },
  { name: 'Build 41', color: 'info', status: 'Running' },
] as const;

function togglePin(name: string) {
  pinned.value = pinned.value.includes(name)
    ? pinned.value.filter((pin) => pin !== name)
    : [...pinned.value, name];
}
</script>

<template>
  <h2 class="text-headline-small mb-4">FrTileActions</h2>
  <p class="text-medium-emphasis mb-6">
    Custom: buttons on an <code>FrTile</code>, shown only while the tile is hovered or holds focus,
    or always with <code>shown</code>. They keep their space while hidden, so the tile does not
    change shape, and can still be tabbed to. On a screen with no hover they always show. The
    <code>FrBtn</code>s inside are text buttons in the tile's text colour.
  </p>

  <h3 class="text-body-large mb-2">Hover a tile, or Tab to it: a pinned tile shows its pin</h3>
  <fr-inline id="tiles" wrap>
    <fr-tile
      v-for="build in builds"
      :key="build.name"
      :color="build.color"
      :status-label="build.status"
      padding="xx-small"
    >
      <fr-inline gap="small">
        <fr-text variant="subtitle2" as="span" weight="bold">{{ build.name }}</fr-text>
        <fr-tile-actions :shown="pinned.includes(build.name)">
          <fr-icon-btn
            :icon="pinned.includes(build.name) ? 'mdi-pin' : 'mdi-pin-outline'"
            :label="`Pin ${build.name}`"
            size="small"
            @click="togglePin(build.name)"
          />
          <fr-btn label="Retry" size="small" />
        </fr-tile-actions>
      </fr-inline>
    </fr-tile>
  </fr-inline>
</template>

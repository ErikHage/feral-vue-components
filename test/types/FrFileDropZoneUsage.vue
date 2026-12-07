<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get
  FrFileDropZone's own props, event and slot on an imported FrFileDropZone.
  GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { ref } from 'vue';
import { FrChip, FrFileDropZone } from '../../src';

const photos = ref<File[]>([]);

function keep(files: File[]) {
  photos.value.push(...files);
}
</script>

<template>
  <fr-file-drop-zone
    id="photos"
    label="Photos"
    description="Of the beds"
    accept=".jpg, .jpeg, .png"
    multiple
    prompt="Drop photos here"
    hint="JPEG or PNG"
    icon="mdi-camera"
    width="480"
    @add="keep"
  >
    <fr-chip v-for="photo in photos" :key="photo.name" :label="photo.name" removable />
  </fr-file-drop-zone>
  <fr-file-drop-zone error="Too big" disabled />

  <!-- @vue-expect-error a drop zone's add hands over Files, not a FileList -->
  <fr-file-drop-zone @add="(files: FileList) => files" />
  <!-- @vue-expect-error a drop zone's multiple is a boolean -->
  <fr-file-drop-zone multiple="many" />
</template>

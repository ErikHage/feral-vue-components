<script setup lang="ts">
import { ref } from 'vue';

const photos = ref<File[]>([]);
const error = ref<string | undefined>(undefined);

// The host checks what it is given: the zone does not filter dropped files
function keep(files: File[]) {
  const rejected = files.filter((file) => !file.type.startsWith('image/'));
  error.value = rejected.length
    ? `Not a photo: ${rejected.map((f) => f.name).join(', ')}`
    : undefined;
  photos.value.push(...files.filter((file) => file.type.startsWith('image/')));
}

function remove(name: string) {
  photos.value = photos.value.filter((photo) => photo.name !== name);
}
</script>

<template>
  <h2 class="text-headline-small mb-4">FrFileDropZone</h2>
  <p class="text-medium-emphasis mb-6">
    A roomy area to drop files on or click to choose them. It keeps no files: each pick or drop
    emits <code>add</code>, and the host checks, keeps and lists them, here as removable chips.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <fr-file-drop-zone
        id="photos"
        label="Photos"
        description="Of the beds this week"
        accept="image/*"
        multiple
        hint="JPEG or PNG"
        :error="error"
        @add="keep"
      >
        <fr-chip
          v-for="photo in photos"
          :key="photo.name"
          :label="photo.name"
          size="small"
          removable
          @remove="remove(photo.name)"
        />
      </fr-file-drop-zone>
      <p class="mt-2">
        Kept: <code id="kept">{{ photos.map((p) => p.name).join(', ') || 'none' }}</code>
      </p>
    </fr-col>
    <fr-col cols="12" md="6">
      <fr-file-drop-zone id="disabled" label="Disabled" disabled prompt="Uploads are closed" />
    </fr-col>
  </fr-row>
</template>

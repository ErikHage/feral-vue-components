<script setup lang="ts">
// A drawn wallboard, so the page needs no image files or network
const board =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">' +
      '<rect width="640" height="360" fill="#263238"/>' +
      '<polyline points="20,300 120,220 220,250 320,140 420,180 520,90 620,120" fill="none" ' +
      'stroke="#4fc3f7" stroke-width="6"/>' +
      '<rect x="20" y="20" width="180" height="40" rx="6" fill="#37474f"/>' +
      '<rect x="220" y="20" width="180" height="40" rx="6" fill="#37474f"/></svg>',
  );
</script>

<template>
  <h2 class="text-headline-small mb-4">FrStamp</h2>
  <p class="text-medium-emphasis mb-6">
    Custom: large words at a slight tilt in a bordered, tinted frame, like a rubber stamp.
    <code>color</code> is <code>danger</code> (the default), <code>warning</code>,
    <code>success</code> or <code>info</code>. Given <code>src</code> and <code>alt</code>, the
    stamp sits across the middle of the picture, sized to it.
  </p>
  <fr-row>
    <fr-col cols="12">
      <h3 class="text-body-large mb-6">Alone: each colour</h3>
      <fr-inline wrap class="pa-4" style="gap: 48px">
        <fr-stamp id="danger" text="Embargo" />
        <fr-stamp id="warning" text="Draft" color="warning" />
        <fr-stamp id="success" text="Approved" color="success" />
        <fr-stamp id="info" text="Copy" color="info" />
      </fr-inline>
    </fr-col>
    <fr-col cols="12" md="8">
      <h3 class="text-body-large mb-2">Over a picture, full width</h3>
      <fr-stamp id="over" text="Embargo" :src="board" alt="Sales wallboard" />
    </fr-col>
    <fr-col cols="12" md="4">
      <h3 class="text-body-large mb-2">Over a picture, width 200: a smaller stamp</h3>
      <fr-stamp id="small" color="info" :src="board" alt="Sales wallboard" width="200">
        Stale
      </fr-stamp>
      <h3 class="text-body-large mt-4 mb-2">No words: the bare picture</h3>
      <fr-stamp id="bare" :src="board" alt="Sales wallboard" width="200" />
    </fr-col>
  </fr-row>
</template>

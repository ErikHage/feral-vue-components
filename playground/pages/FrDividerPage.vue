<template>
  <h2 class="text-headline-small mb-4">FrDivider</h2>
  <p class="text-medium-emphasis mb-6">
    A thin line in Vuetify's own look, across or <code>vertical</code>. Its default slot is a label
    in the middle of the line. VDivider's inset, thickness, colour and variant are not taken.
  </p>
  <h3 class="text-body-large">Plain, with margin classes as the apps use it</h3>
  <fr-divider id="plain" class="my-4" />
  <h3 class="text-body-large">A label in the middle</h3>
  <fr-divider id="labelled" class="my-4">Sowing</fr-divider>
  <fr-divider class="my-4">or</fr-divider>
  <h3 class="text-body-large">thickness 3, dashed, color primary: ignored</h3>
  <fr-divider id="ignored" class="my-4" :thickness="3" variant="dashed" color="primary" />
  <h3 class="text-body-large mb-2">Vertical, between buttons</h3>
  <div class="d-flex align-center ga-2" style="height: 36px">
    <fr-btn variant="text" label="Edit" />
    <fr-divider id="vertical" vertical />
    <fr-btn variant="text" label="Delete" />
  </div>
</template>

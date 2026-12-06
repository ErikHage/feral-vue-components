<template>
  <h2 class="text-headline-small mb-4">FrDivider</h2>
  <p class="text-medium-emphasis mb-6">
    Wraps <code>VDivider</code>. No defaults. With something in its default slot, the line splits
    around it.
  </p>
  <h3 class="text-body-large">Plain, with margin classes as the apps use it</h3>
  <fr-divider class="my-4" />
  <h3 class="text-body-large">Default slot</h3>
  <fr-divider class="my-4">or</fr-divider>
  <fr-divider class="my-4"><fr-chip size="small" color="primary" label="2026" /></fr-divider>
  <h3 class="text-body-large">thickness 3, dashed, color primary</h3>
  <fr-divider class="my-4" :thickness="3" variant="dashed" color="primary" />
  <h3 class="text-body-large mb-2">Vertical, between buttons</h3>
  <div class="d-flex align-center ga-2" style="height: 36px">
    <fr-btn variant="text" label="Edit" />
    <fr-divider vertical />
    <fr-btn variant="text" label="Delete" />
  </div>
</template>

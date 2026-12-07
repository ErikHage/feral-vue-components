<template>
  <h2 class="text-headline-small mb-4">FrSpinner</h2>
  <p class="text-medium-emphasis mb-6">
    Shows that something is loading: a spinning ring, primary by default, named Loading for
    assistive technology. <code>size</code> is in pixels or <code>small</code>, <code>large</code>,
    <code>x-large</code>; <code>thin</code> draws a 2px ring.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Defaults</h3>
      <fr-spinner id="plain" />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">As the plant pages use it: size 100, success</h3>
      <fr-spinner id="page" size="100" color="success" label="Loading plant" />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Sizes: small, large, x-large</h3>
      <fr-inline>
        <fr-spinner id="small" size="small" />
        <fr-spinner id="large" size="large" />
        <fr-spinner id="x-large" size="x-large" />
      </fr-inline>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">thin, contrast, on a coloured surface</h3>
      <fr-surface color="primary" class="d-inline-flex align-center ga-2">
        <fr-spinner id="contrast" :size="20" thin color="contrast" label="Saving" />
        Saving
      </fr-surface>
    </fr-col>
  </fr-row>
</template>

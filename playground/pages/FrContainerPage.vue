<template>
  <h2 class="text-headline-small mb-4">FrContainer</h2>
  <p class="text-medium-emphasis mb-6">
    Holds a page's content; its default slot is the content. It spans the full width unless
    <code>:fluid="false"</code>; <code>max-width</code> centres it at no wider than that;
    <code>fill-height</code> makes it as tall as the window below the app bar, its content centred
    down it. The outlines show each container's size.
  </p>
  <h3 class="text-body-large mb-2">Default: fluid, always the full width</h3>
  <fr-container class="mb-6" style="outline: 1px dashed rgb(var(--v-theme-primary))">
    <fr-row>
      <fr-col v-for="n in 3" :key="n"
        ><fr-code-block class="ma-0">col {{ n }}</fr-code-block></fr-col
      >
    </fr-row>
  </fr-container>
  <h3 class="text-body-large mb-2">max-width="400"</h3>
  <fr-container
    id="narrow"
    class="mb-6"
    :max-width="400"
    style="outline: 1px dashed rgb(var(--v-theme-primary))"
  >
    <fr-code-block class="ma-0">A narrow container, centred</fr-code-block>
  </fr-container>
  <h3 class="text-body-large mb-2">:fluid="false": Vuetify's width for the screen</h3>
  <fr-container class="mb-6" :fluid="false" style="outline: 1px dashed rgb(var(--v-theme-primary))">
    <fr-code-block class="ma-0">Capped: 1000px from 1145px</fr-code-block>
  </fr-container>
  <h3 class="text-body-large mb-2">fill-height max-width="360": a sign-in form</h3>
  <fr-container
    id="fill"
    fill-height
    :max-width="360"
    style="outline: 1px dashed rgb(var(--v-theme-primary))"
  >
    <fr-card title="Sign in">The card sits in the middle of the window's height.</fr-card>
  </fr-container>
</template>

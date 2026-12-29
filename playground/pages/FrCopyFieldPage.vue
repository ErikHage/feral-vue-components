<template>
  <h2 class="text-headline-small mb-4">FrCopyField</h2>
  <p class="text-medium-emphasis mb-6">
    Custom: text with a button that copies it. On a device that can hover, the button shows when the
    field is hovered or the button has keyboard focus, unless show-button is always.
  </p>

  <h3 class="text-body-large mb-2">Defaults: the whole text</h3>
  <fr-copy-field id="plain" text="north-bed-2026" class="mb-6" />

  <h3 class="text-body-large mb-2">show-button always: in view without a hover</h3>
  <fr-copy-field id="always" text="north-bed-2026" show-button="always" class="mb-6" />

  <h3 class="text-body-large mb-2">truncate and tooltip: hover the text for the whole hash</h3>
  <fr-copy-field
    id="hash"
    text="9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08"
    truncate
    tooltip
    class="mb-6"
  />

  <h3 class="text-body-large mb-2">start-length 10, end-length 0</h3>
  <fr-copy-field
    id="start-only"
    text="https://garden.example/plots/north-bed/notes"
    truncate
    :start-length="10"
    :end-length="0"
    class="mb-6"
  />

  <h3 class="text-body-large mb-2">Long text in a narrow space: it wraps</h3>
  <div style="max-width: 280px">
    <fr-copy-field id="narrow" text="feral_cs_aB3dE6gH9kL2mN5pQ8rS1tU4vW7xY0zA3bC6dE9fG2h" />
  </div>
</template>

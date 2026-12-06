<script setup lang="ts">
const snippet = `<fr-card title="Harvest" subtitle="Tomatoes">
  Three kilos this week.
  <template #actions><fr-btn label="Save" /></template>
</fr-card>`;

const payload = JSON.stringify(
  {
    session: 'FIX.4.4:FERAL->EXCHANGE',
    plants: Array.from({ length: 12 }, (_, n) => ({ id: n + 1, name: `Plant ${n + 1}` })),
  },
  null,
  2,
);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrCodeBlock</h2>
  <p class="text-medium-emphasis mb-6">
    A plain <code>&lt;pre&gt;</code>: its default slot is the code, shown exactly as written, in a
    fixed-width font on a tinted, bordered panel. Long lines wrap; past <code>max-height</code> it
    scrolls. <code>label</code> names it and puts it in the tab order; <code>copyable</code> adds a
    copy button in the corner.
  </p>
  <h3 class="text-body-large mb-2">Text in the slot, copyable</h3>
  <fr-code-block id="code-command" class="mb-6" copyable
    >npm install @feral-auth/vue-components</fr-code-block
  >
  <h3 class="text-body-large mb-2">Several lines, from a string</h3>
  <fr-code-block id="code-snippet" class="mb-6">{{ snippet }}</fr-code-block>
  <h3 class="text-body-large mb-2">A long line wraps</h3>
  <fr-code-block id="code-long" class="mb-6">{{
    'const veryLongLine = "' + 'tomato, '.repeat(40) + '";'
  }}</fr-code-block>
  <h3 class="text-body-large mb-2">max-height 200, label and copyable: scrolls by keyboard</h3>
  <fr-code-block id="code-payload" class="mb-6" :max-height="200" label="Request body" copyable>{{
    payload
  }}</fr-code-block>
  <h3 class="text-body-large mb-2">Overridden with classes and style</h3>
  <fr-code-block
    id="code-override"
    class="pa-2 rounded-0"
    style="border-color: rgb(var(--v-theme-primary))"
    >npm test</fr-code-block
  >
</template>

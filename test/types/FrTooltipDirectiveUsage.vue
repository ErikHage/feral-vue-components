<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get v-fr-tooltip's
  value types, registered globally by FeralComponents
-->
<template>
  <button v-fr-tooltip="'Save the planting'">Save</button>
  <button v-fr-tooltip="{ text: 'Delete', location: 'left' }">Delete</button>
  <button v-fr-tooltip="3">Three</button>
  <button v-fr-tooltip="null">None</button>

  <!-- @vue-expect-error a tooltip shows on top, bottom, left or right of its element -->
  <button v-fr-tooltip="{ text: 'Delete', location: 'middle' }">Delete</button>
  <!-- @vue-expect-error a tooltip's text is words, not a list -->
  <button v-fr-tooltip="['Save']">Save</button>
</template>

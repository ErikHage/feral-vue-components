<template>
  <h2 class="text-headline-small mb-4">FrCol</h2>
  <p class="text-medium-emphasis mb-6">
    A column of an <code>FrRow</code>; its default slot is the column's content. <code>cols</code>,
    <code>sm</code>, <code>md</code>, <code>lg</code> and <code>xl</code> say how many of the 12
    columns it spans from that screen size up: 1 to 12, <code>auto</code> to fit its content, or a
    bare attribute to share the row equally. Unset, columns share the row equally. Resize the window
    to see the breakpoints.
  </p>
  <h3 class="text-body-large mb-2">cols="12" md="6" lg="3"</h3>
  <fr-row class="mb-6">
    <fr-col v-for="n in 4" :key="n" cols="12" md="6" lg="3">
      <fr-card :title="`Column ${n}`">FrCards in FrCols.</fr-card>
    </fr-col>
  </fr-row>
  <h3 class="text-body-large mb-2">Equal, auto and fixed widths</h3>
  <fr-row>
    <fr-col><fr-code-block class="ma-0">fr-col</fr-code-block></fr-col>
    <fr-col cols="auto"><fr-code-block class="ma-0">cols auto</fr-code-block></fr-col>
    <fr-col cols="4"><fr-code-block class="ma-0">cols 4</fr-code-block></fr-col>
  </fr-row>
</template>

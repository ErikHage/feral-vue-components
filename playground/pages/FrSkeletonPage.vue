<template>
  <h2 class="text-headline-small mb-4">FrSkeleton</h2>
  <p class="text-medium-emphasis mb-6">
    Grey shapes standing in for content still loading: a <code>variant</code>, stacked
    <code>rows</code> times, announced as a status named by <code>label</code>.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">As the recipe page will use it</h3>
      <fr-skeleton id="recipe" variant="article" elevation="2" class="mx-auto" width="600" />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Text, the default</h3>
      <fr-skeleton id="text" />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Heading, 240px</h3>
      <fr-skeleton id="heading" variant="heading" width="240" />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Paragraph</h3>
      <fr-skeleton id="paragraph" variant="paragraph" />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">List, 3 rows, in a card</h3>
      <fr-card padding="none">
        <fr-skeleton id="list" variant="list" :rows="3" label="Loading approvals" />
      </fr-card>
    </fr-col>
  </fr-row>
</template>

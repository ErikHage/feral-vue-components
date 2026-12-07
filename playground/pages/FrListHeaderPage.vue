<script setup lang="ts">
const herbs = ['Basil', 'Coriander', 'Dill', 'Mint', 'Parsley', 'Sage', 'Thyme'];
</script>

<template>
  <h2 class="text-headline-small mb-4">FrListHeader</h2>
  <p class="text-medium-emphasis mb-6">
    A heading between groups of rows. Its text is its default slot or its <code>title</code>;
    <code>heading-level</code> makes it a real heading.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Default slot and title</h3>
      <fr-list id="plain">
        <fr-list-header>Garden</fr-list-header>
        <fr-list-item prepend-icon="mdi-sprout" title="Plantings" />
        <fr-list-header title="Admin" />
        <fr-list-item prepend-icon="mdi-cog" title="Schedules" />
      </fr-list>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">heading-level="3"</h3>
      <fr-list id="headings">
        <fr-list-header title="Herbs" :heading-level="3" />
        <fr-list-item v-for="name in herbs.slice(0, 3)" :key="name" :title="name" />
        <fr-list-header title="More herbs" :heading-level="3" />
        <fr-list-item v-for="name in herbs.slice(3)" :key="name" :title="name" />
      </fr-list>
    </fr-col>
  </fr-row>
</template>

<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrDataTable's
  own props on an imported FrDataTable, and cell slots typed by the items, as the apps use them.
  GlobalComponentsUsage.vue covers the global registration
-->
<script setup lang="ts">
import { FrDataTable, type FrDataTableColumn } from '../../src';

const columns: FrDataTableColumn[] = [
  { key: 'applicationName', label: 'Name', width: 200 },
  { key: 'actions', label: '', sortable: false, align: 'end' },
];
const applications = [{ applicationId: 'a1', applicationName: 'Harvest' }];
</script>

<template>
  <fr-data-table
    title="Applications"
    :columns="columns"
    :items="applications"
    item-value="applicationId"
    :sort-by="{ key: 'applicationName', order: 'asc' }"
    page-size="all"
    search="har"
    empty-text="No applications"
    label="Applications"
    size="large"
    loading
  >
    <template #cell.actions="{ item }">{{ item.applicationName }}</template>
    <template #empty>No applications</template>
    <template #top><h3>Applications</h3></template>
    <template #actions><button>Add</button></template>
  </fr-data-table>

  <!-- @vue-expect-error a table's rows are sorted asc or desc, not up -->
  <fr-data-table :columns="columns" :sort-by="{ key: 'applicationName', order: 'up' }" />
  <!-- @vue-expect-error a table shows a number of rows a page, or all -->
  <fr-data-table :columns="columns" page-size="many" />
  <fr-data-table :columns="columns" :items="applications">
    <template #cell.actions="{ item }">
      <!-- @vue-expect-error the cell slot is typed by the items, which have no 'owner' -->
      {{ item.owner }}
    </template>
  </fr-data-table>
</template>

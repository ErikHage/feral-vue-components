<script setup lang="ts">
import { ref } from 'vue';
import type { FrDataTableColumn } from '../../src';

const columns: FrDataTableColumn[] = [
  { key: 'username', label: 'Username' },
  { key: 'role', label: 'Role' },
  { key: 'plantings', label: 'Plantings', align: 'end' },
  { key: 'actions', label: '', sortable: false, align: 'end', width: 120 },
];
const users = ref([
  { userId: 1, username: 'erik', role: 'admin', plantings: 42 },
  { userId: 2, username: 'robin', role: 'grower', plantings: 17 },
  { userId: 3, username: 'sam', role: 'grower', plantings: 8 },
  { userId: 4, username: 'alex', role: 'viewer', plantings: 0 },
]);
const loading = ref(false);
const last = ref('nothing yet');
const search = ref('');

const mapColumns: FrDataTableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'size', label: 'Size', align: 'end' },
];
const maps = Array.from({ length: 23 }, (_, index) => ({
  mapId: index + 1,
  name: `Bed ${String(index + 1).padStart(2, '0')}`,
  size: `${(index % 5) + 2} × ${(index % 3) + 1} m`,
}));

function reload() {
  loading.value = true;
  setTimeout(() => {
    loading.value = false;
  }, 1500);
}
</script>

<template>
  <h2 class="text-headline-small mb-4">FrDataTable</h2>
  <p class="text-medium-emphasis mb-6">
    A sortable table of <code>items</code> in pages, laid out by its <code>columns</code>. Cells
    come from the <code>cell.&lt;key&gt;</code> slots; <code>title</code>, <code>top</code> and
    <code>actions</code> share a header bar.
  </p>
  <h3 class="text-body-large mb-2">As in the admin pages (last: {{ last }})</h3>
  <fr-data-table
    id="admin"
    title="Manage Users"
    :columns="columns"
    :items="users"
    item-value="userId"
    :loading="loading"
    label="Users"
    class="mb-2"
  >
    <template #actions>
      <fr-btn size="small" label="Reload" variant="tonal" @click="reload" />
      <fr-btn size="small" label="Invite" />
    </template>
    <template #cell.role="{ item }">
      <fr-chip
        size="small"
        :color="item.role === 'admin' ? 'primary' : undefined"
        :label="item.role"
      />
    </template>
    <template #cell.actions="{ item }">
      <fr-icon-btn
        icon="mdi-pencil"
        :label="`Edit ${item.username}`"
        @click="last = `edit ${item.username}`"
      />
      <fr-icon-btn
        icon="mdi-delete"
        color="danger"
        :label="`Delete ${item.username}`"
        @click="last = `delete ${item.username}`"
      />
    </template>
  </fr-data-table>
  <h3 class="text-body-large mt-6 mb-2">
    As on the maps page: search in top, sorted by name, page-size="all", empty-text
  </h3>
  <fr-data-table
    id="maps"
    title="Maps"
    :columns="mapColumns"
    :items="maps"
    item-value="mapId"
    :sort-by="{ key: 'name', order: 'desc' }"
    :search="search"
    page-size="all"
    empty-text="No maps found"
    class="mb-6"
  >
    <template #top>
      <fr-text-field v-model="search" placeholder="Search" icon="mdi-magnify" width="220" />
    </template>
  </fr-data-table>
  <h3 class="text-body-large mb-2">23 rows, 10 a page: the footer shows</h3>
  <fr-data-table id="paged" :columns="mapColumns" :items="maps" item-value="mapId" class="mb-6" />
  <h3 class="text-body-large mb-2">size="large"</h3>
  <fr-data-table
    id="large"
    :columns="columns"
    :items="users.slice(0, 2)"
    size="large"
    class="mb-6"
  />
  <h3 class="text-body-large mb-2">No items: the empty slot</h3>
  <fr-data-table id="empty" :columns="columns">
    <template #empty>No users yet. Invite one first.</template>
  </fr-data-table>
</template>

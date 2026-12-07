<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove consumers get FrTable's own
  props, its slots, and a row slot typed by its items. GlobalComponentsUsage.vue covers the global
  registration
-->
<script setup lang="ts">
import { FrTable, type FrTablePagerLabels } from '../../src';

interface Plant {
  plantId: number;
  name: string;
}

const plants: Plant[] = [{ plantId: 1, name: 'Tomato' }];
const labels: FrTablePagerLabels = { previous: 'Anterior' };
const onRow = (plant: Plant): string => plant.name;
</script>

<template>
  <fr-table title="Harvest" label="Harvest" size="large" height="50vh" fixed-header clickable-rows>
    <template #top><h3>This week</h3></template>
    <template #actions><button>Add</button></template>
    <thead>
      <tr>
        <th>Plant</th>
      </tr>
    </thead>
  </fr-table>

  <fr-table
    :items="plants"
    item-value="plantId"
    loading
    empty-text="No plants"
    paged
    has-next
    pager-id="plants"
    :pager-labels="labels"
    :page-size="10"
    :page-sizes="[10, 25]"
    @next="() => {}"
    @update:page-size="(size: number) => size"
  >
    <template #head><th>Plant</th></template>
    <template #row="{ item, index }">
      <tr>
        <td>{{ onRow(item) }} {{ index + 1 }}</td>
      </tr>
    </template>
    <template #loading>Fetching</template>
    <template #empty>None</template>
    <template #pager-start>Start</template>
    <template #pager-end>End</template>
  </fr-table>
  <fr-table :items="plants" :item-value="(plant) => plant.name" />

  <!-- @vue-expect-error item-value is one of the items' fields -->
  <fr-table :items="plants" item-value="id" />
  <fr-table :items="plants">
    <template #row="{ item }">
      <!-- @vue-expect-error the row slot's item is the items' type -->
      {{ item.colour }}
    </template>
  </fr-table>
  <!-- @vue-expect-error size is large or unset -->
  <fr-table size="small" />
  <!-- @vue-expect-error page sizes are numbers -->
  <fr-table :page-sizes="['10']" />
  <!-- @vue-expect-error pager labels are first, previous, next or last -->
  <fr-table :pager-labels="{ back: 'Back' }" />
</template>

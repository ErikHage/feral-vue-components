<script setup lang="ts">
import { computed, ref } from 'vue';

interface Planting {
  id: number;
  plant: string;
  plot: string;
  kilos: number;
  status: 'growing' | 'harvested' | 'failed';
}

const plantings: Planting[] = Array.from({ length: 23 }, (_, i) => ({
  id: i + 1,
  plant: ['Tomato', 'Courgette', 'Beans', 'Basil', 'Kale'][i % 5]!,
  plot: `Bed ${(i % 4) + 1}`,
  kilos: (i * 7) % 13,
  status: (['growing', 'harvested', 'failed'] as const)[i % 3]!,
}));

// The pages are fetched as a service would hand them over: only has-next and has-previous are known
const pageSize = ref(5);
const start = ref(0);
const page = computed(() => plantings.slice(start.value, start.value + pageSize.value));
const hasPrevious = computed(() => start.value > 0);
const hasNext = computed(() => start.value + pageSize.value < plantings.length);

function goTo(where: 'first' | 'previous' | 'next' | 'last') {
  const last = Math.floor((plantings.length - 1) / pageSize.value) * pageSize.value;
  start.value = {
    first: 0,
    previous: Math.max(0, start.value - pageSize.value),
    next: start.value + pageSize.value,
    last,
  }[where];
}

function resize(size: number) {
  pageSize.value = size;
  start.value = 0;
}

const opened = ref<number>();

const loading = ref(true);
const fetched = ref<Planting[]>([]);
function reload() {
  loading.value = true;
  fetched.value = [];
  setTimeout(() => {
    fetched.value = plantings.slice(0, 3);
    loading.value = false;
  }, 1500);
}
reload();

const book = [
  { price: 101.5, size: 12, depth: 20, side: 'ask' },
  { price: 101.25, size: 30, depth: 37, side: 'ask' },
  { price: 101.0, size: 8, depth: 84, side: 'ask' },
  { price: 100.75, size: 14, depth: 24, side: 'bid' },
  { price: 100.5, size: 22, depth: 62, side: 'bid' },
  { price: 100.25, size: 40, depth: 100, side: 'bid' },
];
</script>

<template>
  <h2 class="text-headline-small mb-4">FrTable</h2>
  <p class="text-medium-emphasis mb-6">
    A plain table: write its rows in the default slot, or give it <code>items</code> and a
    <code>row</code> slot. Compact unless <code>size="large"</code>. Rows and cells take their look
    from attributes.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Markup: key and value, a shrunk heading column</h3>
      <fr-table id="details" label="Plant details">
        <tbody>
          <tr>
            <th shrink>Family</th>
            <td>Nightshade</td>
          </tr>
          <tr>
            <th shrink>Days to harvest</th>
            <td>70</td>
          </tr>
          <tr>
            <th shrink>Tags</th>
            <td>
              <fr-chip class="me-2 my-1">Annual</fr-chip><fr-chip class="me-2 my-1">Vine</fr-chip
              ><fr-chip class="me-2 my-1">Heirloom</fr-chip
              ><fr-chip class="me-2 my-1">Greenhouse</fr-chip
              ><fr-chip class="me-2 my-1">Staked</fr-chip>
            </td>
          </tr>
        </tbody>
      </fr-table>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Items, loading then filled; empty</h3>
      <fr-table id="loading" :items="fetched" :loading="loading" title="Latest">
        <template #actions><fr-btn size="small" @click="reload">Reload</fr-btn></template>
        <template #head>
          <th>Plant</th>
          <th data-align="end">Kilos</th>
        </template>
        <template #row="{ item }">
          <tr>
            <td>{{ item.plant }}</td>
            <td data-align="end">{{ item.kilos }}</td>
          </tr>
        </template>
      </fr-table>
      <fr-table id="empty" :items="[]" empty-text="Nothing planted yet" class="mt-4" />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Paged, clickable rows, row states</h3>
      <fr-table
        id="paged"
        :items="page"
        label="Plantings"
        clickable-rows
        paged
        pager-id="plantings"
        :has-next="hasNext"
        :has-previous="hasPrevious"
        :page-size="pageSize"
        :page-sizes="[5, 10, 25]"
        @first="goTo('first')"
        @previous="goTo('previous')"
        @next="goTo('next')"
        @last="goTo('last')"
        @update:page-size="resize"
      >
        <template #head>
          <th shrink>#</th>
          <th>Plant</th>
          <th>Plot</th>
          <th data-align="end">Kilos</th>
        </template>
        <template #row="{ item }">
          <tr
            :aria-selected="opened === item.id ? 'true' : undefined"
            :aria-disabled="item.status === 'failed' ? 'true' : undefined"
            @click="opened = item.id"
          >
            <td shrink>{{ item.id }}</td>
            <td>{{ item.plant }}</td>
            <td>{{ item.plot }}</td>
            <td data-align="end">{{ item.kilos }}</td>
          </tr>
        </template>
        <template #pager-start>
          <span class="text-body-small text-medium-emphasis">
            {{ start + 1 }}–{{ Math.min(start + pageSize, plantings.length) }} of
            {{ plantings.length }}
          </span>
        </template>
      </fr-table>
      <p id="opened" class="text-body-small mt-2">Opened: {{ opened ?? 'none' }}</p>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">height="200": grows up to it, header kept in view</h3>
      <fr-table id="bounded" :items="plantings" height="200">
        <template #head>
          <th>Plant</th>
          <th data-align="end">Kilos</th>
        </template>
        <template #row="{ item }">
          <tr>
            <td>{{ item.plant }}</td>
            <td data-align="end">{{ item.kilos }}</td>
          </tr>
        </template>
      </fr-table>
      <h3 class="text-body-large mt-4 mb-2">
        height="200" with few rows: only as tall as they are
      </h3>
      <fr-table id="short" :items="plantings.slice(0, 2)" height="200">
        <template #row="{ item }">
          <tr>
            <td>{{ item.plant }}</td>
          </tr>
        </template>
      </fr-table>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Tones, levels, filled, a rowgroup and details</h3>
      <fr-table id="tones" size="large">
        <tbody>
          <tr>
            <th scope="rowgroup" colspan="2">Bed 1</th>
          </tr>
          <tr data-tone="success">
            <td>Tomato</td>
            <td data-align="end">Harvested</td>
          </tr>
          <tr data-details>
            <td colspan="2">12 kg over three pickings</td>
          </tr>
          <tr data-tone="warning" data-tone-level="3">
            <td>Courgette</td>
            <td data-align="end">Late</td>
          </tr>
          <tr>
            <td>Beans</td>
            <td data-align="end" data-tone="danger" data-tone-filled>Failed</td>
          </tr>
          <tr data-tone="info" aria-selected="true">
            <td>Basil</td>
            <td data-align="end">Picked, selected</td>
          </tr>
        </tbody>
      </fr-table>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Depth: an order book (101.25 at 37% with --fr-depth)</h3>
      <fr-table id="book">
        <thead>
          <tr>
            <th data-align="end">Price</th>
            <th data-align="end">Size</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="level in book"
            :key="level.price"
            :data-tone="level.side === 'ask' ? 'danger' : 'success'"
            :data-depth="level.depth"
            :data-depth-from="level.side === 'ask' ? 'end' : undefined"
            :style="level.depth % 2 ? { '--fr-depth': `${level.depth}%` } : undefined"
          >
            <td data-align="end">{{ level.price.toFixed(2) }}</td>
            <td data-align="end">{{ level.size }}</td>
          </tr>
        </tbody>
      </fr-table>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">A select in a cell keeps its value whole</h3>
      <fr-table id="select-cell">
        <tbody>
          <tr>
            <td shrink>Tomato</td>
            <td>
              <fr-select
                :model-value="'INACTIVE'"
                :options="['ACTIVE', 'INACTIVE']"
                aria-label="Status"
              />
            </td>
            <td>A long note that would otherwise squeeze the select beside it down to nothing</td>
          </tr>
        </tbody>
      </fr-table>
    </fr-col>
  </fr-row>
</template>

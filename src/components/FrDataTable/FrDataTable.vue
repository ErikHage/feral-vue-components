<script setup lang="ts" generic="Item">
import { camelize, computed, onMounted, ref, useAttrs, watch } from 'vue';
import { VDataTable, VDataTableFooter } from 'vuetify/components/VDataTable';
import { VDivider } from 'vuetify/components/VDivider';
import type {
  FrDataTableColumn,
  FrDataTablePageSize,
  FrDataTableSlots,
  FrDataTableSort,
} from './types';

// The caller's attributes (@click:row, v-model of the selected rows...) are bound before the look, so the look wins
defineOptions({ name: 'FrDataTable', inheritAttrs: false });

// A sortable table of items in pages, laid out by its columns. A column's cells show the item's
// value at its key, or the #cell.<key>="{ item }" slot
const props = withDefaults(
  defineProps<{
    /** The columns, in order */
    columns: readonly FrDataTableColumn[];
    items?: readonly Item[];
    /** The item's property that tells one row from another */
    itemValue?: string;
    /** The table's heading, on the left of the header bar, in a card title's type */
    title?: string;
    /** The column sorted by first. Later clicks on the headings sort by others */
    sortBy?: FrDataTableSort;
    /** How many rows a page shows, or all of them. The pages' footer shows only when they don't fit on one */
    pageSize?: FrDataTablePageSize;
    /** Shows only the rows with a value containing this text */
    search?: string;
    /** Shown in place of the rows when there are none, unless the empty slot is given */
    emptyText?: string;
    /** A bar under the headings while the items are being fetched */
    loading?: boolean;
    /** What the table holds, for assistive tech, such as Failed runs */
    label?: string;
    /** large spaces the rows out; unset is compact */
    size?: 'large';
  }>(),
  {
    items: () => [],
    itemValue: 'id',
    title: undefined,
    sortBy: undefined,
    pageSize: 10,
    search: undefined,
    emptyText: undefined,
    loading: false,
    label: undefined,
    size: undefined,
  },
);

const slots = defineSlots<FrDataTableSlots<Item>>();

const sorted = ref<FrDataTableSort[]>(props.sortBy ? [props.sortBy] : []);

// Vuetify makes a sortable heading focusable but does not say how it is sorted
const ARIA_SORT = { asc: 'ascending', desc: 'descending' } as const;

const headers = computed(() =>
  props.columns.map((column) => {
    const sortable = column.sortable !== false;
    const order = sorted.value.find((sort) => sort.key === column.key)?.order;
    return {
      key: column.key,
      title: column.label,
      sortable,
      width: column.width,
      align: column.align,
      headerProps: sortable ? { 'aria-sort': order ? ARIA_SORT[order] : 'none' } : undefined,
    };
  }),
);

const itemsPerPage = computed(() => (props.pageSize === 'all' ? -1 : props.pageSize));
const fitsOnOnePage = computed(
  () => props.pageSize === 'all' || props.items.length <= props.pageSize,
);

/** The keys of the columns whose cells the caller fills */
// The footer is drawn here, inside fr-data-table__footer, so tests find it without Vuetify's
// class. It takes the caller's footer settings (items-per-page-options, page-text...) as
// VDataTable would. A function, not a computed: the attributes aren't reactive, but the template
// re-renders when they change
const attrs = useAttrs();
function footerProps() {
  const camelized = Object.fromEntries(
    Object.entries(attrs).map(([name, value]) => [camelize(name), value]),
  );
  return VDataTableFooter.filterProps(
    camelized as Parameters<typeof VDataTableFooter.filterProps>[0],
  );
}

const cellKeys = computed(() =>
  Object.keys(slots)
    .filter((name) => name.startsWith('cell.'))
    .map((name) => name.slice('cell.'.length)),
);

// VDataTable gives the <table> itself no caption or name, so the label is put on it here
const table = ref<InstanceType<typeof VDataTable>>();

function nameTable() {
  const element = (table.value?.$el as HTMLElement).querySelector('table') as HTMLTableElement;
  if (props.label) {
    element.setAttribute('aria-label', props.label);
  } else {
    element.removeAttribute('aria-label');
  }
}

onMounted(nameTable);
watch(() => props.label, nameTable);
</script>

<!--
  Given a title, top or actions, FrDataTable builds VDataTable's top itself: a bar padded as a
  card's title is, with the title and the top content on the left and the actions on the right.
  Only the cell slots the caller gives are passed on
-->
<template>
  <v-data-table
    ref="table"
    v-bind="$attrs"
    v-model:sort-by="sorted"
    class="fr-data-table"
    :headers="headers"
    :items="props.items as unknown[]"
    :item-value="props.itemValue"
    :items-per-page="itemsPerPage"
    :hide-default-footer="fitsOnOnePage"
    :search="props.search"
    :no-data-text="props.emptyText"
    :loading="props.loading"
    :density="props.size === 'large' ? 'comfortable' : 'compact'"
    hover
  >
    <template v-if="props.title != null || slots.top || slots.actions" #top>
      <div class="fr-data-table__header d-flex align-center justify-start">
        <div v-if="props.title != null" class="fr-data-table__title text-title-large">
          {{ props.title }}
        </div>
        <slot name="top" />
        <div v-if="slots.actions" class="fr-data-table__actions d-flex align-center ga-2 ms-auto">
          <slot name="actions" />
        </div>
      </div>
    </template>
    <template v-for="key in cellKeys" :key="key" #[`item.${key}`]="{ item }">
      <slot :name="`cell.${key}`" :item="item as Item" />
    </template>
    <template v-if="slots.empty" #no-data>
      <slot name="empty" />
    </template>
    <template v-if="!fitsOnOnePage" #bottom>
      <div class="fr-data-table__footer">
        <v-divider />
        <v-data-table-footer v-bind="footerProps()" />
      </div>
    </template>
  </v-data-table>
</template>

<!-- FrTable's look, its cells and header bar -->
<style src="../../styles/tables.css"></style>

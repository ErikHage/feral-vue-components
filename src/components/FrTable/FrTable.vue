<script setup lang="ts" generic="Item">
import { computed, nextTick, onMounted, onUpdated, ref, watch } from 'vue';
import { useLocale } from 'vuetify';
import { VTable } from 'vuetify/components/VTable';
import { FrBtn } from '../FrBtn';
import { FrSelect } from '../FrSelect';
import { FrSkeleton } from '../FrSkeleton';
import { cssLength } from '../../utils/css-length';
import type { FrTableItemValue, FrTablePage, FrTablePagerLabels, FrTableSlots } from './types';

defineOptions({ name: 'FrTable' });

// A table, either of the caller's own <thead> and <tbody> markup, or of items through the head
// and row slots. Paged, it adds First / Previous / Next / Last buttons; its ids (paginated-table,
// page-rows-tbody, skeleton-tbody, <pager-id>-*-page) are the ones acceptance drivers page with
const props = withDefaults(
  defineProps<{
    /** The rows, each shown by the row slot; without items, the default slot holds the table's markup */
    items?: readonly Item[];
    /** What tells one item from another: the key of a field, or a function of the item */
    itemValue?: FrTableItemValue<Item>;
    /** With items: they are being fetched, so until any arrive, skeleton rows (or the loading slot) show */
    loading?: boolean;
    /** With items: shown when there are none, unless the empty slot is given */
    emptyText?: string;
    /** The table's heading, on the left of the header bar, in a card title's type */
    title?: string;
    /** What the table holds, for assistive tech, as a caption not shown on screen, such as Pending approvals */
    label?: string;
    /** large spaces the rows out; unset is compact */
    size?: 'large';
    /**
     * The tallest the table grows, in pixels or any CSS length, its rows scrolling beyond it;
     * unset or auto grows with the rows. A table of few rows stays only as tall as they are
     */
    height?: number | string;
    /** Keeps the heading row in view while the rows scroll; on by default when a height is set */
    fixedHeader?: boolean;
    /** Rows open something when clicked: a pointer, a tint on hover, and each row in the tab order */
    clickableRows?: boolean;
    /** Shows First / Previous / Next / Last buttons under the table */
    paged?: boolean;
    /** There is a page after this one: Next and Last are enabled */
    hasNext?: boolean;
    /** There is a page before this one: First and Previous are enabled */
    hasPrevious?: boolean;
    /** The page buttons' ids are <pager-id>-first-page and so on */
    pagerId?: string;
    /** The page buttons' words, such as a translated { previous: 'Anterior' }; any left out are English */
    pagerLabels?: FrTablePagerLabels;
    /** The rows a page shows, picked from page-sizes */
    pageSize?: number;
    /** With page sizes to choose from, a Page size picker (v-model:page-size) sits at the end of the pager */
    pageSizes?: readonly number[];
  }>(),
  {
    items: undefined,
    itemValue: 'id' as never,
    loading: false,
    emptyText: undefined,
    title: undefined,
    label: undefined,
    size: undefined,
    height: undefined,
    fixedHeader: undefined,
    clickableRows: false,
    paged: false,
    hasNext: false,
    hasPrevious: false,
    pagerId: 'btn',
    pagerLabels: () => ({}),
    pageSize: undefined,
    pageSizes: undefined,
  },
);

const emit = defineEmits<{
  first: [];
  previous: [];
  next: [];
  last: [];
  /** The page size picked */
  'update:pageSize': [size: number];
}>();

const slots = defineSlots<FrTableSlots<Item>>();

const { t } = useLocale();

const bounded = computed(() => props.height !== undefined && props.height !== 'auto');

const PAGER_LABELS: Record<FrTablePage, string> = {
  first: 'First',
  previous: 'Previous',
  next: 'Next',
  last: 'Last',
};

const PAGES: readonly FrTablePage[] = ['first', 'previous', 'next', 'last'];

function pagerLabel(page: FrTablePage): string {
  return props.pagerLabels[page] ?? PAGER_LABELS[page];
}

function pageDisabled(page: FrTablePage): boolean {
  return page === 'first' || page === 'previous' ? !props.hasPrevious : !props.hasNext;
}

function keyOf(item: Item): PropertyKey {
  return typeof props.itemValue === 'function'
    ? props.itemValue(item)
    : ((item as Record<string, PropertyKey>)[props.itemValue as string] as PropertyKey);
}

const table = ref<InstanceType<typeof VTable>>();
const pager = ref<HTMLElement>();

// Clickable rows are the caller's own <tr>s, so each is put in the tab order here and opened by
// Enter or Space as a click would
function rows(): HTMLTableRowElement[] {
  // The VTable is always there once mounted or updated, which is the only time this runs
  const element = table.value!.$el as HTMLElement;
  return [
    ...element.querySelectorAll<HTMLTableRowElement>(
      'tbody:not(.fr-table__skeleton) > tr:not(.fr-table__empty)',
    ),
  ];
}

function makeRowsFocusable() {
  if (props.clickableRows) {
    rows()
      .filter((row) => !row.hasAttribute('tabindex'))
      .forEach((row) => row.setAttribute('tabindex', '0'));
  }
}

onMounted(makeRowsFocusable);
onUpdated(makeRowsFocusable);

function onRowKeydown(event: KeyboardEvent) {
  const row = event.target as HTMLElement;
  if (props.clickableRows && row.tagName === 'TR' && ['Enter', ' '].includes(event.key)) {
    event.preventDefault();
    row.click();
  }
}

// A page button is disabled on reaching the first or last page, which would drop its focus, so
// focus moves to the buttons that lead back, if a page button was what was pressed and focus has
// not gone elsewhere
let pagePressed = false;

function page(direction: FrTablePage) {
  pagePressed = true;
  emit(direction as 'first');
}

function keepPagerFocus(towards: FrTablePage) {
  const active = document.activeElement;
  const focusLost = pager.value?.contains(active) || active === document.body;
  if (pagePressed && focusLost) {
    void nextTick(() =>
      pager.value?.querySelector<HTMLElement>(`[id="${props.pagerId}-${towards}-page"]`)?.focus(),
    );
  }
  pagePressed = false;
}

watch(
  () => props.hasPrevious,
  (has) => has || keepPagerFocus('next'),
);
watch(
  () => props.hasNext,
  (has) => has || keepPagerFocus('previous'),
);
</script>

<!--
  The caller's attributes land on the root, which holds the VTable and, when paged, the pager
  under it. Given a title, top or actions, the VTable's top is a bar padded as a card's title is,
  with the title and the top content on the left and the actions on the right
-->
<template>
  <div class="fr-table">
    <v-table
      :id="props.paged ? 'paginated-table' : undefined"
      ref="table"
      class="fr-table__table"
      :class="{
        'fr-table--clickable-rows': props.clickableRows,
        'fr-table--bounded': bounded,
      }"
      :style="bounded ? { '--fr-table-height': cssLength(props.height!) } : undefined"
      :density="props.size === 'large' ? 'comfortable' : 'compact'"
      :fixed-header="props.fixedHeader ?? bounded"
      :hover="props.clickableRows"
      @keydown="onRowKeydown"
    >
      <template v-if="props.title != null || slots.top || slots.actions" #top>
        <div class="fr-table__header d-flex align-center justify-start">
          <div v-if="props.title != null" class="fr-table__title text-title-large">
            {{ props.title }}
          </div>
          <slot name="top" />
          <div v-if="slots.actions" class="fr-table__actions d-flex align-center ga-2 ms-auto">
            <slot name="actions" />
          </div>
        </div>
      </template>
      <caption v-if="props.label" class="d-sr-only">
        {{
          props.label
        }}
      </caption>
      <template v-if="props.items">
        <thead v-if="slots.head">
          <tr>
            <slot name="head" />
          </tr>
        </thead>
        <tbody
          v-if="props.loading && props.items.length === 0"
          id="skeleton-tbody"
          class="fr-table__skeleton"
        >
          <tr>
            <td colspan="1000">
              <slot name="loading">
                <fr-skeleton variant="list" :rows="5" />
              </slot>
            </td>
          </tr>
        </tbody>
        <tbody v-else id="page-rows-tbody">
          <tr v-if="props.items.length === 0" class="fr-table__empty">
            <td colspan="1000">
              <slot name="empty">{{ props.emptyText ?? t('$vuetify.noDataText') }}</slot>
            </td>
          </tr>
          <template v-for="(item, index) in props.items" v-else :key="keyOf(item)">
            <slot name="row" :item="item" :index="index" />
          </template>
        </tbody>
      </template>
      <slot v-else />
    </v-table>

    <div v-if="props.paged" ref="pager" class="fr-table__pager">
      <div class="fr-table__pager-start d-flex align-center ga-2">
        <slot name="pager-start" />
      </div>
      <div class="fr-table__pages d-flex justify-center ga-2">
        <fr-btn
          v-for="direction in PAGES"
          :id="`${props.pagerId}-${direction}-page`"
          :key="direction"
          :label="pagerLabel(direction)"
          size="small"
          variant="tonal"
          :disabled="pageDisabled(direction)"
          @click="page(direction)"
        />
      </div>
      <div class="fr-table__pager-end d-flex align-center justify-end ga-2">
        <template v-if="props.pageSizes">
          <label
            :id="`${props.pagerId}-page-size-label`"
            :for="`${props.pagerId}-page-size`"
            class="text-body-medium text-medium-emphasis text-no-wrap"
            >Page size</label
          >
          <fr-select
            :id="`${props.pagerId}-page-size`"
            :model-value="props.pageSize"
            :options="props.pageSizes"
            size="small"
            width="96"
            @update:model-value="(size: unknown) => emit('update:pageSize', size as number)"
          />
        </template>
        <slot name="pager-end" />
      </div>
    </div>
  </div>
</template>

<!-- The look FrTable shares, its cells and header bar -->
<style src="../../styles/tokens.css"></style>
<style src="../../styles/tables.css"></style>

<style>
@layer vuetify-components {
  .v-table.fr-table--bounded > .v-table__wrapper {
    max-height: var(--fr-table-height);
  }

  .fr-table--clickable-rows > .v-table__wrapper > table > tbody > tr {
    cursor: pointer;
  }

  .fr-table--clickable-rows > .v-table__wrapper > table > tbody > tr:focus-visible {
    outline: var(--fr-focus-ring-width) solid rgb(var(--v-theme-primary));
    outline-offset: -2px;
  }

  /*
    The page buttons sit in the middle, the two ends sharing what is left; where they don't all
    fit, the ends wrap onto lines of their own rather than squeeze or cover the buttons
  */
  .fr-table__pager {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-top: 16px;
  }

  .fr-table__pager-start,
  .fr-table__pager-end {
    flex: 1 1 0;
    min-width: max-content;
  }

  .fr-table__pager-start:empty,
  .fr-table__pager-end:empty {
    min-width: 0;
  }

  /*
    Row states come from the caller's own attributes: aria-selected="true" tints a picked row,
    aria-disabled="true" dims one that cannot be acted on, and a row headed by
    <th scope="rowgroup"> heads the rows grouped under it
  */
  .v-table.fr-table__table > .v-table__wrapper > table > tbody > tr[aria-selected='true'] > * {
    background: rgba(var(--v-theme-primary), 0.08);
  }

  .v-table.fr-table__table > .v-table__wrapper > table > tbody > tr[aria-disabled='true'] > * {
    opacity: 0.5;
  }

  .v-table.fr-table__table > .v-table__wrapper > table > tbody > tr > th[scope='rowgroup'],
  .v-table.fr-table__table > .v-table__wrapper > table > tbody > tr > th[scope='rowgroup'] ~ * {
    background: rgba(var(--v-theme-on-surface), 0.05);
  }

  /* A row marked data-details, opened under the row it tells more of, sits on a faint tint */
  .v-table.fr-table__table > .v-table__wrapper > table > tbody > tr[data-details] > * {
    background: rgba(var(--v-theme-on-surface), 0.03);
  }

  /*
    data-tone="<tone>" tints a row, or a cell, in a shared tone so it reads at a glance in a list
    that moves quickly, such as an order book's bids and asks; data-tone-level (2-4) deepens the
    tint, and data-tone-filled fills it solid with text in the tone's contrast
  */
  .fr-table__table [data-tone='primary'] {
    --fr-tone: var(--v-theme-primary);
    --fr-on-tone: var(--v-theme-on-primary);
  }
  .fr-table__table [data-tone='success'] {
    --fr-tone: var(--v-theme-success);
    --fr-on-tone: var(--v-theme-on-success);
  }
  .fr-table__table [data-tone='info'] {
    --fr-tone: var(--v-theme-info);
    --fr-on-tone: var(--v-theme-on-info);
  }
  .fr-table__table [data-tone='warning'] {
    --fr-tone: var(--v-theme-warning);
    --fr-on-tone: var(--v-theme-on-warning);
  }
  .fr-table__table [data-tone='danger'] {
    --fr-tone: var(--v-theme-error);
    --fr-on-tone: var(--v-theme-on-error);
  }
  .fr-table__table [data-tone-level='2'] {
    --fr-tone-alpha: 0.2;
  }
  .fr-table__table [data-tone-level='3'] {
    --fr-tone-alpha: 0.28;
  }
  .fr-table__table [data-tone-level='4'] {
    --fr-tone-alpha: 0.36;
  }

  .v-table.fr-table__table > .v-table__wrapper > table > tbody > tr[data-tone] > *,
  .v-table.fr-table__table > .v-table__wrapper > table > tbody > tr > [data-tone] {
    background: rgba(var(--fr-tone), var(--fr-tone-alpha, 0.12));
  }

  .v-table.fr-table__table
    > .v-table__wrapper
    > table
    > tbody
    > tr[data-tone][data-tone-filled]
    > *,
  .v-table.fr-table__table
    > .v-table__wrapper
    > table
    > tbody
    > tr
    > [data-tone][data-tone-filled] {
    background: rgb(var(--fr-tone));
    color: rgb(var(--fr-on-tone));
  }

  /*
    data-depth (0-100, in steps of 2) draws a bar across a toned row, as long as that share of the
    row, such as an order book's depth up to each level; it runs from the row's start, or from its
    end with data-depth-from="end", so a book's bids and asks can grow out from the prices they
    meet at. The row's cells stay clear for it
  */
  .fr-table__table tr[data-depth='0'] {
    --fr-depth: 0%;
  }
  .fr-table__table tr[data-depth='2'] {
    --fr-depth: 2%;
  }
  .fr-table__table tr[data-depth='4'] {
    --fr-depth: 4%;
  }
  .fr-table__table tr[data-depth='6'] {
    --fr-depth: 6%;
  }
  .fr-table__table tr[data-depth='8'] {
    --fr-depth: 8%;
  }
  .fr-table__table tr[data-depth='10'] {
    --fr-depth: 10%;
  }
  .fr-table__table tr[data-depth='12'] {
    --fr-depth: 12%;
  }
  .fr-table__table tr[data-depth='14'] {
    --fr-depth: 14%;
  }
  .fr-table__table tr[data-depth='16'] {
    --fr-depth: 16%;
  }
  .fr-table__table tr[data-depth='18'] {
    --fr-depth: 18%;
  }
  .fr-table__table tr[data-depth='20'] {
    --fr-depth: 20%;
  }
  .fr-table__table tr[data-depth='22'] {
    --fr-depth: 22%;
  }
  .fr-table__table tr[data-depth='24'] {
    --fr-depth: 24%;
  }
  .fr-table__table tr[data-depth='26'] {
    --fr-depth: 26%;
  }
  .fr-table__table tr[data-depth='28'] {
    --fr-depth: 28%;
  }
  .fr-table__table tr[data-depth='30'] {
    --fr-depth: 30%;
  }
  .fr-table__table tr[data-depth='32'] {
    --fr-depth: 32%;
  }
  .fr-table__table tr[data-depth='34'] {
    --fr-depth: 34%;
  }
  .fr-table__table tr[data-depth='36'] {
    --fr-depth: 36%;
  }
  .fr-table__table tr[data-depth='38'] {
    --fr-depth: 38%;
  }
  .fr-table__table tr[data-depth='40'] {
    --fr-depth: 40%;
  }
  .fr-table__table tr[data-depth='42'] {
    --fr-depth: 42%;
  }
  .fr-table__table tr[data-depth='44'] {
    --fr-depth: 44%;
  }
  .fr-table__table tr[data-depth='46'] {
    --fr-depth: 46%;
  }
  .fr-table__table tr[data-depth='48'] {
    --fr-depth: 48%;
  }
  .fr-table__table tr[data-depth='50'] {
    --fr-depth: 50%;
  }
  .fr-table__table tr[data-depth='52'] {
    --fr-depth: 52%;
  }
  .fr-table__table tr[data-depth='54'] {
    --fr-depth: 54%;
  }
  .fr-table__table tr[data-depth='56'] {
    --fr-depth: 56%;
  }
  .fr-table__table tr[data-depth='58'] {
    --fr-depth: 58%;
  }
  .fr-table__table tr[data-depth='60'] {
    --fr-depth: 60%;
  }
  .fr-table__table tr[data-depth='62'] {
    --fr-depth: 62%;
  }
  .fr-table__table tr[data-depth='64'] {
    --fr-depth: 64%;
  }
  .fr-table__table tr[data-depth='66'] {
    --fr-depth: 66%;
  }
  .fr-table__table tr[data-depth='68'] {
    --fr-depth: 68%;
  }
  .fr-table__table tr[data-depth='70'] {
    --fr-depth: 70%;
  }
  .fr-table__table tr[data-depth='72'] {
    --fr-depth: 72%;
  }
  .fr-table__table tr[data-depth='74'] {
    --fr-depth: 74%;
  }
  .fr-table__table tr[data-depth='76'] {
    --fr-depth: 76%;
  }
  .fr-table__table tr[data-depth='78'] {
    --fr-depth: 78%;
  }
  .fr-table__table tr[data-depth='80'] {
    --fr-depth: 80%;
  }
  .fr-table__table tr[data-depth='82'] {
    --fr-depth: 82%;
  }
  .fr-table__table tr[data-depth='84'] {
    --fr-depth: 84%;
  }
  .fr-table__table tr[data-depth='86'] {
    --fr-depth: 86%;
  }
  .fr-table__table tr[data-depth='88'] {
    --fr-depth: 88%;
  }
  .fr-table__table tr[data-depth='90'] {
    --fr-depth: 90%;
  }
  .fr-table__table tr[data-depth='92'] {
    --fr-depth: 92%;
  }
  .fr-table__table tr[data-depth='94'] {
    --fr-depth: 94%;
  }
  .fr-table__table tr[data-depth='96'] {
    --fr-depth: 96%;
  }
  .fr-table__table tr[data-depth='98'] {
    --fr-depth: 98%;
  }
  .fr-table__table tr[data-depth='100'] {
    --fr-depth: 100%;
  }

  .v-table.fr-table__table > .v-table__wrapper > table > tbody > tr[data-depth][data-tone] {
    background-image: linear-gradient(
      to right,
      rgba(var(--fr-tone), var(--fr-tone-alpha, 0.2)) var(--fr-depth, 0%),
      transparent var(--fr-depth, 0%)
    );
  }

  .v-table.fr-table__table
    > .v-table__wrapper
    > table
    > tbody
    > tr[data-depth][data-depth-from='end'][data-tone] {
    background-image: linear-gradient(
      to left,
      rgba(var(--fr-tone), var(--fr-tone-alpha, 0.2)) var(--fr-depth, 0%),
      transparent var(--fr-depth, 0%)
    );
  }

  .v-table.fr-table__table > .v-table__wrapper > table > tbody > tr[data-depth][data-tone] > * {
    background: transparent;
  }

  /* A picked row that carries its own tone keeps it, marked by a line above and below instead */
  .v-table.fr-table__table
    > .v-table__wrapper
    > table
    > tbody
    > tr[aria-selected='true'][data-tone]
    > * {
    box-shadow:
      inset 0 2px rgb(var(--v-theme-primary)),
      inset 0 -2px rgb(var(--v-theme-primary));
  }
}
</style>

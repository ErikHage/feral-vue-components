<script setup lang="ts" generic="Item">
import { computed, onBeforeUnmount, onMounted, ref, type VNode, watch } from 'vue';
import { FrBtn } from '../FrBtn';
import { FrCol } from '../FrCol';
import { FrDivider } from '../FrDivider';
import { FrList } from '../FrList';
import { FrListItem } from '../FrListItem';
import { FrRow } from '../FrRow';
import { cssLength } from '../../utils/css-length';
import { dayOf, daysApart, type FrDiaryDate } from './days';
import type { FrDiaryDayScope } from './types';
import { useFrLabels } from '../FrLabelsProvider/labels';

defineOptions({ name: 'FrDiary' });

const labels = useFrLabels();

const props = defineProps<{
  /** Everything to place in the diary, in any order */
  records: readonly Item[];
  /** A record's date: read as the local day it falls on. Records whose date can't be read are left out */
  dateOf: (record: Item) => FrDiaryDate;
  /** The tallest each column grows before it scrolls: a CSS length, or pixels. 75vh if not given */
  maxHeight?: number | string;
  /**
   * Takes the rest of the window below where the diary starts, less what follows it on the page,
   * so the page does not scroll. Each column scrolls on its own. Not less than 300px. maxHeight
   * has no effect
   */
  fill?: boolean;
}>();

/**
 * The day shown, as YYYY-MM-DD. When it names no day with records, the newest is shown, and
 * v-model told
 */
const model = defineModel<string | null>({ default: null });

defineSlots<{
  /** The shown day's content. Given the day and its records */
  day?: (scope: FrDiaryDayScope<Item>) => VNode[];
  /** Beside the day's heading: buttons that act on the day. Given the day and its records */
  actions?: (scope: FrDiaryDayScope<Item>) => VNode[];
  /** Shown instead when there are no records */
  empty?: () => VNode[];
}>();

const recordsByDay = computed(() => {
  const byDay: Record<string, Item[]> = {};
  for (const record of props.records) {
    const day = dayOf(props.dateOf(record));
    if (day) (byDay[day] ??= []).push(record);
  }
  return byDay;
});

// Newest first. YYYY-MM-DD sorts as text
const days = computed(() => Object.keys(recordsByDay.value).sort().reverse());

// The days, with a gap marked between two more than a day apart
const entries = computed(() =>
  days.value.flatMap((day, i) => {
    const next = days.value[i + 1];
    return next && daysApart(next, day) > 1
      ? [
          { day, gap: false },
          { day: `${day}-gap`, gap: true },
        ]
      : [{ day, gap: false }];
  }),
);

const shownDay = computed(() =>
  model.value && recordsByDay.value[model.value] ? model.value : (days.value[0] ?? null),
);

// Read only where a day is shown. days runs newest first, so older is the next one along
const shownIndex = computed(() => days.value.indexOf(shownDay.value!));
const olderDay = computed(() => days.value[shownIndex.value + 1] ?? null);
const newerDay = computed(() => (shownIndex.value > 0 ? days.value[shownIndex.value - 1]! : null));

const root = ref<{ $el: HTMLElement } | null>(null);
// The height fill gives the diary, in pixels, once measured
const fillHeight = ref<number | null>(null);
let observer: ResizeObserver | undefined;

// The window's height, less the diary's distance from the top of the page and what follows it.
// Scrolling changes neither. What follows is read with the diary made taller than the window
// for a moment, so that a page's min-height (such as v-app's) adds no empty space to it. Runs
// only while the diary is mounted
function measure() {
  const el = root.value!.$el;
  const top = el.getBoundingClientRect().top + window.scrollY;
  el.style.height = `${window.innerHeight * 2}px`;
  const below =
    document.documentElement.scrollHeight - (el.getBoundingClientRect().bottom + window.scrollY);
  el.style.height = '';
  fillHeight.value = Math.floor(window.innerHeight - top - below);
}

function startFill() {
  measure();
  window.addEventListener('resize', measure);
  // Content above or below the diary changes the size of an ancestor that holds both. Not always
  // the body's: while the page fits the window, a min-height (such as v-app's) keeps the body
  // the window's height. Up to the body, or to the top of the tree where the diary is mounted
  // outside the document, as in a page's unit test
  observer = new ResizeObserver(measure);
  for (let el: HTMLElement | null = root.value!.$el; el && el !== document.documentElement;) {
    observer.observe(el);
    el = el.parentElement;
  }
}

function stopFill() {
  window.removeEventListener('resize', measure);
  observer?.disconnect();
  observer = undefined;
  fillHeight.value = null;
}

onMounted(() => {
  if (props.fill) startFill();
});
// After the page updates, so that the first measure reads the page as it will be
watch(
  () => props.fill,
  (fill) => (fill ? startFill() : stopFill()),
  { flush: 'post' },
);
onBeforeUnmount(stopFill);

// Set only when given, so that a caller's class can still set them
const rootStyle = computed(() => ({
  '--fr-diary-max-height': props.maxHeight == null ? undefined : cssLength(props.maxHeight),
  '--fr-diary-height': props.fill && fillHeight.value != null ? `${fillHeight.value}px` : undefined,
}));

watch(
  shownDay,
  (day) => {
    if (day !== model.value) model.value = day;
  },
  { immediate: true },
);
</script>

<!--
  A column of the days with records, newest first, beside the shown day's records, with Older and
  Newer buttons either side of its heading. Modelled on DayTimeline in vigilant-harvest-app. The
  look is Vuetify's: the days are a nav FrList, the shown one active in the theme's primary. The
  heights are layer rules over custom properties, so a caller's class can change them. The
  caller's attributes fall through onto the FrRow at the root
-->
<template>
  <fr-row ref="root" class="fr-diary" :class="{ 'fr-diary--fill': fill }" :style="rootStyle">
    <fr-col cols="5" sm="4" md="3" xl="2" class="fr-diary__days d-flex flex-column border-e">
      <fr-list nav class="flex-grow-1 overflow-y-auto" :aria-label="labels.diary.days">
        <template v-for="entry in entries" :key="entry.day">
          <fr-list-item v-if="entry.gap" title="..." class="text-center" disabled />
          <fr-list-item
            v-else
            :title="entry.day"
            :active="entry.day === shownDay"
            color="primary"
            @click="model = entry.day"
          />
        </template>
      </fr-list>
    </fr-col>

    <fr-col cols="7" sm="8" md="9" xl="10" class="fr-diary__page pa-5 overflow-y-auto">
      <div v-if="shownDay">
        <div class="d-flex flex-wrap justify-space-between align-center ga-2">
          <fr-btn
            variant="tonal"
            color="neutral"
            icon="mdi-chevron-left"
            :label="labels.diary.older"
            :disabled="!olderDay"
            @click="model = olderDay"
          />
          <div class="d-flex align-center ga-3">
            <h2 class="fr-diary__day text-title-large">{{ shownDay }}</h2>
            <slot name="actions" :day="shownDay" :records="recordsByDay[shownDay]!" />
          </div>
          <fr-btn
            variant="tonal"
            color="neutral"
            icon="mdi-chevron-right"
            icon-position="end"
            :label="labels.diary.newer"
            :disabled="!newerDay"
            @click="model = newerDay"
          />
        </div>
        <fr-divider class="my-4" />
        <slot name="day" :day="shownDay" :records="recordsByDay[shownDay]!" />
      </div>
      <slot v-else name="empty" />
    </fr-col>
  </fr-row>
</template>

<!--
  In Vuetify's components layer, so a caller's class wins. Without fill, each column stops at
  --fr-diary-max-height. With fill, the row takes --fr-diary-height on one line, and the columns
  stretch to it.
  The day's heading has no margin: Vuetify 4 leaves the browser's on an h2
-->
<style>
@layer vuetify-components {
  .fr-diary__days,
  .fr-diary__page {
    max-height: var(--fr-diary-max-height, 75vh);
  }

  .fr-diary__days {
    overflow: hidden;
  }

  /* One line, or the columns would take their content's height, not the row's. Two classes, to
     beat .v-row's flex-wrap in the same layer whatever order the CSS loads in */
  .fr-diary.fr-diary--fill {
    flex-wrap: nowrap;
    height: var(--fr-diary-height, auto);
    min-height: var(--fr-diary-min-height, 300px);
  }

  .fr-diary--fill > .fr-diary__days,
  .fr-diary--fill > .fr-diary__page {
    max-height: none;
  }

  .fr-diary__day {
    margin: 0;
  }
}
</style>

<script setup lang="ts">
import { computed, type PropType, ref, useId, watch } from 'vue';
import { useDate } from 'vuetify';
import { VBtn } from 'vuetify/components/VBtn';
import { VCard } from 'vuetify/components/VCard';
import { VDatePicker } from 'vuetify/components/VDatePicker';
import { VList, VListItem } from 'vuetify/components/VList';
import { VMenu } from 'vuetify/components/VMenu';
import { FrTextField } from '../FrTextField';
import { FrTooltip } from '../FrTooltip';
import { type FrFieldSize, LABEL_POSITION_PROP, LABEL_PROPS } from '../../utils/field-labelling';
import type { FrDateRange, FrDateRangePreset } from './types';
import { useFrLabels } from '../FrLabelsProvider/labels';

// A field showing a range of days, picked from a calendar that opens under it. The model is
// [start, end] as YYYY-MM-DD days in the viewer's calendar, so a host can read them as UTC days
// or local ones as it needs
defineOptions({ name: 'FrDateRangeField', inheritAttrs: false });

const labels = useFrLabels();

const props = defineProps({
  ...LABEL_PROPS,
  ...LABEL_POSITION_PROP,
  /** [start, end], each YYYY-MM-DD; empty shows no range */
  modelValue: { type: Array as unknown as PropType<FrDateRange>, default: () => [] },
  /** The earliest day that can be picked, YYYY-MM-DD */
  min: { type: String, default: undefined },
  /** The latest day that can be picked, YYYY-MM-DD */
  max: { type: String, default: undefined },
  placeholder: { type: String, default: undefined },
  /** Ranges picked in one click from a list beside the calendar; those past min or max are off */
  presets: { type: Array as PropType<FrDateRangePreset[]>, default: () => [] },
  /** An mdi icon at the start of the field */
  icon: { type: String, default: 'mdi-calendar-range' },
  /** A message shown under the field; marks it invalid */
  error: { type: String, default: undefined },
  /** Marks the field invalid without a message */
  invalid: { type: Boolean, default: false },
  /** Says so under the field while it has no range, and marks the label */
  required: { type: Boolean, default: false },
  /** Shows a button that empties the range */
  clearable: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  /** Shows the range but doesn't open the calendar */
  readonly: { type: Boolean, default: false },
  /**
   * Lands on the input. The calendar is <id>-menu, each day in it <id>-day-<YYYY-MM-DD>, and each
   * preset <id>-preset-<n>, carrying its label as data-label. The range written above the calendar
   * is <id>-range
   */
  id: { type: String, default: undefined },
  /** 'small' and unset are compact, 'small' with a small label; 'large' is comfortable */
  size: {
    type: String as PropType<FrFieldSize>,
    default: undefined,
    validator: (value: string) => ['small', 'large'].includes(value),
  },
});

const emit = defineEmits<{
  /** The new range, or [] once cleared */
  'update:modelValue': [value: FrDateRange];
}>();

defineSlots<Record<never, never>>();

const adapter = useDate();
const generatedId = useId();
const fieldId = computed(() => props.id || generatedId);
const open = ref(false);

/** The days picked in the calendar so far: none, the start, or the start and the end */
const picked = ref<unknown[]>([]);
const month = ref(0);
const year = ref(0);

const day = (iso: string | undefined) => (iso ? adapter.parseISO(iso) : undefined);
const iso = (date: unknown) => adapter.toISO(date);

/** The range in the app's locale, saying what both days share once, such as Dec 1 – 5, 2026 */
const display = computed(() => {
  if (props.modelValue.length !== 2) {
    return '';
  }
  const days = props.modelValue.map(day);
  return shortRange(days) ?? days.map((value) => adapter.format(value, 'fullDate')).join(' – ');
});

// The adapter can't write a range, so Intl does, in the adapter's locale and with the parts its
// fullDate has. Another date library's locale may not be a language code: then there is none
function shortRange([start, end]: unknown[]) {
  const locale: unknown = adapter.locale;
  if (typeof locale !== 'string') {
    return undefined;
  }
  try {
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).formatRange(adapter.toJsDate(start), adapter.toJsDate(end));
  } catch {
    return undefined;
  }
}

/** Whether the field is too narrow for the range, as last measured */
const cutOff = ref(false);
const hovered = ref(false);
const focused = ref(false);
/** What the tooltip opens over */
const input = ref<HTMLElement>();

// Measured as the pointer, focus or calendar arrives, which is when it matters
function measure() {
  input.value = document.getElementById(fieldId.value) ?? undefined;
  cutOff.value = !!input.value && input.value.scrollWidth > input.value.clientWidth;
}

// A tap has no hover to end, so it would leave the tooltip open
function onPointerEnter(event: PointerEvent) {
  if (event.pointerType !== 'touch') {
    measure();
    hovered.value = true;
  }
}

function onFocusIn() {
  measure();
  focused.value = true;
}

const showTooltip = computed(
  () => (hovered.value || focused.value) && cutOff.value && !open.value && !!display.value,
);

const shownMonth = computed(() => `${year.value}-${String(month.value + 1).padStart(2, '0')}`);
const pickedIso = computed(() => picked.value.map(iso));

// The field is read-only, so Enter and Space open the calendar, as they would a button's menu
function openCalendar() {
  if (!props.disabled && !props.readonly) {
    open.value = true;
  }
}

// Opening starts from the range as it stands, showing the month it ends in (or this month when
// there is none)
watch(open, (isOpen) => {
  if (isOpen) {
    measure();
    // The tooltip stays shut after the calendar closes, until the field is reached again
    hovered.value = false;
    focused.value = false;
    const [start, end] = props.modelValue;
    picked.value = start && end ? [day(start), day(end)] : [];
    const shown = day(end) ?? adapter.date();
    month.value = adapter.getMonth(shown);
    year.value = adapter.getYear(shown);
  } else if (picked.value.length === 1) {
    // Closed after picking a single day: that day is the whole range
    choose(picked.value[0], picked.value[0]);
  }
});

// The first click starts a range and the second ends it, closing the calendar
function pick(days: unknown) {
  picked.value = days as unknown[];
  if (picked.value.length > 1) {
    choose(picked.value[0], picked.value[picked.value.length - 1]);
    picked.value = [];
    open.value = false;
  }
}

function isPicked(isoDate: string) {
  const [start, end] = pickedIso.value;
  return end ? isoDate >= start! && isoDate <= end : isoDate === start;
}

function outOfBounds(preset: FrDateRangePreset) {
  return (
    (props.min !== undefined && preset.range[0] < props.min) ||
    (props.max !== undefined && preset.range[1] > props.max)
  );
}

function choosePreset(preset: FrDateRangePreset) {
  picked.value = [];
  emit('update:modelValue', [...preset.range]);
  open.value = false;
}

function choose(start: unknown, end: unknown) {
  const range: FrDateRange = [iso(start), iso(end)];
  if (range.join() !== props.modelValue.join()) {
    emit('update:modelValue', range);
  }
}
</script>

<!--
  An FrTextField that opens a menu holding the presets (above the calendar on narrow screens,
  beside it otherwise) and a range calendar, which draws the hovered range itself. The caller's
  attributes go on to the FrTextField, so class and style land on its labelled group. The field
  is read-only: its only update is the clear button's, which empties the range. A range too long
  for the field is written whole in a tooltip, and above the calendar for touch, which can't hover
-->
<template>
  <v-menu
    v-model="open"
    :close-on-content-click="false"
    location="bottom start"
    :disabled="disabled || readonly"
  >
    <template #activator="{ props: activatorProps }">
      <fr-text-field
        v-bind="{ ...$attrs, ...activatorProps }"
        :id="fieldId"
        class="fr-date-range-field"
        :model-value="display"
        :label="label"
        :description="description"
        :label-icon="labelIcon"
        :label-icon-color="labelIconColor"
        :label-size="labelSize"
        :label-position="labelPosition"
        :width="width"
        :placeholder="placeholder"
        :icon="icon"
        :error="error"
        :invalid="invalid"
        :required="required"
        :clearable="clearable && !disabled && !readonly"
        :disabled="disabled"
        :size="size"
        readonly
        aria-haspopup="dialog"
        @update:model-value="emit('update:modelValue', [])"
        @keydown.enter.prevent="openCalendar"
        @keydown.space.prevent="openCalendar"
        @pointerenter="onPointerEnter"
        @pointerleave="hovered = false"
        @focusin="onFocusIn"
        @focusout="focused = false"
      />
      <!-- It repeats the input's value, which is read out whole, so it doesn't describe it -->
      <fr-tooltip :model-value="showTooltip" :target="input" :text="display" />
    </template>
    <v-card
      :id="`${fieldId}-menu`"
      :data-month="shownMonth"
      role="dialog"
      :aria-label="label || labels.dateRangeField.choose"
    >
      <div
        v-if="cutOff && display"
        :id="`${fieldId}-range`"
        class="text-body-medium font-weight-medium px-4 pt-3"
      >
        {{ display }}
      </div>
      <div class="d-flex flex-column flex-sm-row">
        <v-list
          v-if="presets.length"
          :id="`${fieldId}-presets`"
          density="compact"
          :aria-label="labels.dateRangeField.presets"
          class="py-2"
        >
          <v-list-item
            v-for="(preset, index) in presets"
            :id="`${fieldId}-preset-${index}`"
            :key="preset.label"
            :title="preset.label"
            :data-label="preset.label"
            :disabled="outOfBounds(preset)"
            @click="choosePreset(preset)"
          />
        </v-list>
        <v-date-picker
          v-model:month="month"
          v-model:year="year"
          :model-value="picked"
          multiple="range"
          :min="day(min)"
          :max="day(max)"
          hide-header
          @update:model-value="pick"
        >
          <template #day="{ props: dayProps, item }">
            <v-btn
              v-bind="dayProps"
              :id="`${fieldId}-day-${item.isoDate}`"
              :aria-pressed="String(isPicked(item.isoDate))"
            >
              {{ item.localized }}
            </v-btn>
          </template>
        </v-date-picker>
      </div>
    </v-card>
  </v-menu>
</template>

<!-- Not scoped: the input is FrTextField's -->
<style>
.fr-date-range-field input {
  text-overflow: ellipsis;
}
</style>

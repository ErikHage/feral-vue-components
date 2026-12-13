<script setup lang="ts">
import { computed, type PropType, ref, useId, watch } from 'vue';
import { useDate } from 'vuetify';
import { VBtn } from 'vuetify/components/VBtn';
import { VCard } from 'vuetify/components/VCard';
import { VDatePicker } from 'vuetify/components/VDatePicker';
import { VMenu } from 'vuetify/components/VMenu';
import { FrTextField } from '../FrTextField';
import { type FrFieldSize, LABEL_POSITION_PROP, LABEL_PROPS } from '../../utils/field-labelling';
import { useFrLabels } from '../FrLabelsProvider/labels';

// A field showing one day, picked from a calendar that opens under it. The model is a YYYY-MM-DD
// day in the viewer's calendar, so a host can read it as a UTC day or a local one as it needs
defineOptions({ name: 'FrDateField', inheritAttrs: false });

const labels = useFrLabels();

const props = defineProps({
  ...LABEL_PROPS,
  ...LABEL_POSITION_PROP,
  /** The day, YYYY-MM-DD; null shows none */
  modelValue: { type: String as PropType<string | null>, default: null },
  /** The earliest day that can be picked, YYYY-MM-DD */
  min: { type: String, default: undefined },
  /** The latest day that can be picked, YYYY-MM-DD */
  max: { type: String, default: undefined },
  placeholder: { type: String, default: undefined },
  /** Shown under the field while it has focus, or always with persistentHint */
  hint: { type: String, default: undefined },
  persistentHint: { type: Boolean, default: false },
  /** An mdi icon at the start of the field */
  icon: { type: String, default: 'mdi-calendar' },
  /** A message shown under the field in place of the hint; marks it invalid */
  error: { type: String, default: undefined },
  /** Marks the field invalid without a message */
  invalid: { type: Boolean, default: false },
  /** Says so under the field while it has no day, and marks the label */
  required: { type: Boolean, default: false },
  /** Shows a button that empties the field */
  clearable: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  /** Shows the day but doesn't open the calendar */
  readonly: { type: Boolean, default: false },
  /** Lands on the input. The calendar is <id>-menu, and each day in it <id>-day-<YYYY-MM-DD> */
  id: { type: String, default: undefined },
  /** 'small' and unset are compact, 'small' with a small label; 'large' is comfortable */
  size: {
    type: String as PropType<FrFieldSize>,
    default: undefined,
    validator: (value: string) => ['small', 'large'].includes(value),
  },
});

const emit = defineEmits<{
  /** The picked day, YYYY-MM-DD, or null once cleared */
  'update:modelValue': [value: string | null];
}>();

defineSlots<Record<never, never>>();

const adapter = useDate();
const generatedId = useId();
const fieldId = computed(() => props.id || generatedId);
const open = ref(false);
const month = ref(0);
const year = ref(0);

const day = (iso: string | null | undefined) => (iso ? adapter.parseISO(iso) : undefined);

/** The day in the app's locale, such as Dec 1, 2026 */
const display = computed(() =>
  props.modelValue ? adapter.format(day(props.modelValue), 'fullDate') : '',
);
const shownMonth = computed(() => `${year.value}-${String(month.value + 1).padStart(2, '0')}`);

// The field is read-only, so Enter and Space open the calendar, as they would a button's menu
function openCalendar() {
  if (!props.disabled && !props.readonly) {
    open.value = true;
  }
}

// Opening shows the month of the day picked, or this month when there is none
watch(open, (isOpen) => {
  if (isOpen) {
    const shown = day(props.modelValue) ?? adapter.date();
    month.value = adapter.getMonth(shown);
    year.value = adapter.getYear(shown);
  }
});

// A click on a day picks it and closes the calendar
function pick(date: unknown) {
  const picked = adapter.toISO(date);
  if (picked !== props.modelValue) {
    emit('update:modelValue', picked);
  }
  open.value = false;
}
</script>

<!--
  An FrTextField that opens a menu holding a calendar. The caller's attributes go on to the
  FrTextField, so class and style land on its labelled group. The field is read-only: its only
  update is the clear button's, which empties it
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
        class="fr-date-field"
        :model-value="display"
        :label="label"
        :description="description"
        :label-icon="labelIcon"
        :label-icon-color="labelIconColor"
        :label-size="labelSize"
        :label-position="labelPosition"
        :width="width"
        :placeholder="placeholder"
        :hint="hint"
        :persistent-hint="persistentHint"
        :icon="icon"
        :error="error"
        :invalid="invalid"
        :required="required"
        :clearable="clearable && !disabled && !readonly"
        :disabled="disabled"
        :size="size"
        readonly
        aria-haspopup="dialog"
        @update:model-value="emit('update:modelValue', null)"
        @keydown.enter.prevent="openCalendar"
        @keydown.space.prevent="openCalendar"
      />
    </template>
    <v-card
      :id="`${fieldId}-menu`"
      :data-month="shownMonth"
      role="dialog"
      :aria-label="label || labels.dateField.choose"
    >
      <v-date-picker
        v-model:month="month"
        v-model:year="year"
        :model-value="day(modelValue)"
        :min="day(min)"
        :max="day(max)"
        hide-header
        @update:model-value="pick"
      >
        <template #day="{ props: dayProps, item }">
          <v-btn
            v-bind="dayProps"
            :id="`${fieldId}-day-${item.isoDate}`"
            :aria-pressed="String(item.isoDate === modelValue)"
          >
            {{ item.localized }}
          </v-btn>
        </template>
      </v-date-picker>
    </v-card>
  </v-menu>
</template>

<script setup lang="ts">
import { computed, onMounted, type PropType, ref, shallowRef, useId, watch } from 'vue';
import { VCard } from 'vuetify/components/VCard';
import { VMenu } from 'vuetify/components/VMenu';
import { VTimePicker } from 'vuetify/components/VTimePicker';
import { FrIconBtn } from '../FrIconBtn';
import { FrTextField } from '../FrTextField';
import { type FrFieldSize, LABEL_POSITION_PROP, LABEL_PROPS } from '../../utils/field-labelling';
import { useFrLabels } from '../FrLabelsProvider/labels';
import { formatTime, isTime, parseTime } from './time';
import type { FrTimeFormat } from './types';

// A field holding a time of day, typed or picked from a clock that opens under it. The model is a
// local HH:mm on a 24-hour clock whatever the field shows
defineOptions({ name: 'FrTimeField', inheritAttrs: false });

const labels = useFrLabels();

const props = defineProps({
  ...LABEL_PROPS,
  ...LABEL_POSITION_PROP,
  /** The time, HH:mm on a 24-hour clock; null shows none */
  modelValue: { type: String as PropType<string | null>, default: null },
  /** The earliest time that can be picked or typed, HH:mm */
  min: { type: String, default: undefined },
  /** The latest time that can be picked or typed, HH:mm */
  max: { type: String, default: undefined },
  /** '24hr' shows 14:30, 'ampm' shows 2:30 PM; the model is HH:mm either way */
  format: {
    type: String as PropType<FrTimeFormat>,
    default: '24hr',
    validator: (value: string) => ['24hr', 'ampm'].includes(value),
  },
  /** The minutes the clock offers, every 1, 5, 15... A typed time off the step is kept */
  step: {
    type: Number,
    default: 1,
    validator: (value: number) => [1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60].includes(value),
  },
  /** Shown while the field is empty; an example time in the format when not given */
  placeholder: { type: String, default: undefined },
  /** Shown under the field while it has focus, or always with persistentHint */
  hint: { type: String, default: undefined },
  persistentHint: { type: Boolean, default: false },
  /** An mdi icon at the start of the field; a click on it opens the clock */
  icon: { type: String, default: 'mdi-clock-outline' },
  /** A message shown under the field in place of the hint or its own error; marks it invalid */
  error: { type: String, default: undefined },
  /** Marks the field invalid without a message */
  invalid: { type: Boolean, default: false },
  /** Says so under the field while it has no time, and marks the label */
  required: { type: Boolean, default: false },
  /** Shows a button that empties the field */
  clearable: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  /** Shows the time but takes no typing and doesn't open the clock */
  readonly: { type: Boolean, default: false },
  /** Lands on the input. The clock button is <id>-open and the clock <id>-menu */
  id: { type: String, default: undefined },
  /** 'small' and unset are compact, 'small' with a small label; 'large' is comfortable */
  size: {
    type: String as PropType<FrFieldSize>,
    default: undefined,
    validator: (value: string) => ['small', 'large'].includes(value),
  },
});

const emit = defineEmits<{
  /** The time, HH:mm, or null once cleared or while the typed text is no time */
  'update:modelValue': [value: string | null];
}>();

defineSlots<Record<never, never>>();

const generatedId = useId();
const fieldId = computed(() => props.id || generatedId);
const open = ref(false);
const view = ref<'hour' | 'minute' | 'second'>('hour');
const field = shallowRef<InstanceType<typeof FrTextField> | null>(null);
const fieldBox = shallowRef<HTMLElement>();

const display = (value: string | null) => (isTime(value) ? formatTime(value, props.format) : '');
const text = ref(display(props.modelValue));
const ownError = ref<string>();
const shown = (time: string) => formatTime(time, props.format);
const example = computed(() => shown('14:30'));
const fromAt = computed(() => (isTime(props.min) ? props.min : undefined));
const untilAt = computed(() => (isTime(props.max) ? props.max : undefined));
const pickerValue = computed(() => (isTime(props.modelValue) ? props.modelValue : null));

// The value last sent up, so its echo back through the model doesn't overwrite the text
let echo: string | null | undefined;

function send(value: string | null) {
  if (value !== props.modelValue) {
    echo = value;
    emit('update:modelValue', value);
  }
}

// A model set from outside replaces the text and clears the field's own error
watch(
  () => props.modelValue,
  (value) => {
    const isEcho = value === echo;
    echo = undefined;
    if (!isEcho) {
      text.value = display(value);
      ownError.value = undefined;
    }
  },
);
watch(
  () => props.format,
  () => {
    if (!ownError.value) {
      text.value = display(props.modelValue);
    }
  },
);

/** Why a time can't be had, or undefined when it can */
function outOfRange(time: string) {
  const [from, until] = [fromAt.value, untilAt.value];
  if ((from && time < from) || (until && time > until)) {
    const { between, from: fromText, until: untilText } = labels.value.timeField;
    if (from && until) {
      return between(shown(from), shown(until));
    }
    return from ? fromText(shown(from)) : untilText(shown(until!));
  }
  return undefined;
}

// Typed text takes effect on Enter and on leaving the field: a time is shown in the field's
// format, anything else stays as typed with an error, and the model is null until it is fixed
function commit() {
  if (props.readonly || props.disabled) {
    return;
  }
  const typed = text.value.trim();
  if (!typed) {
    ownError.value = undefined;
    text.value = '';
    send(null);
    return;
  }
  const time = parseTime(typed);
  const problem = time ? outOfRange(time) : labels.value.timeField.invalid(example.value);
  if (time && !problem) {
    ownError.value = undefined;
    text.value = shown(time);
    send(time);
  } else {
    ownError.value = problem;
    send(null);
  }
}

// FrTextField sends each keystroke's text, and null from its clear button
function onText(value: string | null) {
  if (value === null) {
    text.value = '';
    ownError.value = undefined;
    send(null);
  } else {
    text.value = value;
  }
}

function openClock() {
  if (!props.disabled && !props.readonly) {
    open.value = true;
  }
}

// Each pick on the clock sets the model at once
function picked(time: string | null) {
  if (isTime(time)) {
    text.value = shown(time);
    ownError.value = undefined;
    send(time);
  }
}

// The clock sends a time only once it has an hour and minutes, so an hour picked into an empty
// field is that hour on the dot
function pickedHour(hour: number) {
  if (!isTime(props.modelValue)) {
    picked(`${String(hour).padStart(2, '0')}:00`);
  }
}

// The clock always opens on the hours, and closes once the minutes are picked
watch(open, (isOpen) => {
  if (isOpen) {
    view.value = 'hour';
  }
});

onMounted(() => {
  fieldBox.value = (field.value?.$el as HTMLElement).querySelector<HTMLElement>('.v-field')!;
});
</script>

<!--
  An FrTextField that takes typing, with a clock button at its start that opens a menu holding a
  VTimePicker under the field. The caller's attributes go on to the FrTextField, so class and
  style land on its labelled group
-->
<template>
  <fr-text-field
    v-bind="$attrs"
    :id="fieldId"
    ref="field"
    class="fr-time-field"
    :model-value="text"
    :label="label"
    :description="description"
    :label-icon="labelIcon"
    :label-icon-color="labelIconColor"
    :label-size="labelSize"
    :label-position="labelPosition"
    :width="width"
    :placeholder="placeholder ?? example"
    :hint="hint"
    :persistent-hint="persistentHint"
    :error="error ?? ownError"
    :invalid="invalid"
    :required="required"
    :clearable="clearable && !disabled && !readonly"
    :disabled="disabled"
    :readonly="readonly"
    :size="size"
    autocomplete="off"
    @update:model-value="onText"
    @blur="commit"
    @keydown.enter="commit"
    @keydown.down.prevent="openClock"
  >
    <template #start>
      <v-menu
        v-model="open"
        :close-on-content-click="false"
        :target="fieldBox"
        location="bottom start"
        :disabled="disabled || readonly"
      >
        <template #activator="{ props: activatorProps }">
          <fr-icon-btn
            v-bind="activatorProps"
            :id="`${fieldId}-open`"
            class="fr-time-field__open"
            :icon="icon"
            :label="labels.timeField.open(label)"
            size="x-small"
            :disabled="disabled || readonly"
          />
        </template>
        <v-card
          :id="`${fieldId}-menu`"
          class="fr-time-field__clock"
          :data-view="view"
          role="dialog"
          :aria-label="label || labels.timeField.choose"
        >
          <v-time-picker
            v-model:view-mode="view"
            :model-value="pickerValue"
            :format="format"
            :min="fromAt"
            :max="untilAt"
            :allowed-minutes="(minute: number) => minute % step === 0"
            hide-title
            @update:model-value="picked"
            @update:hour="pickedHour"
            @update:minute="open = false"
          />
        </v-card>
      </v-menu>
    </template>
  </fr-text-field>
</template>

<style>
/* The clock button sits where the start icon would, without widening the field */
.fr-time-field .fr-time-field__open {
  margin-inline-start: -4px;
}

/* An empty field's clock shows no hand, rather than one at 0 that looks like a value */
.fr-time-field__clock .v-time-picker-clock--indeterminate .v-time-picker-clock__hand {
  display: none;
}

.fr-time-field__clock .v-time-picker-clock--indeterminate .v-time-picker-clock__item--active {
  background: none;
  color: inherit;
}
</style>

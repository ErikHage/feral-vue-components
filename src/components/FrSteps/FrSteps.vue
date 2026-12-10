<script setup lang="ts">
import { computed, type PropType } from 'vue';
import { FrAvatar } from '../FrAvatar';
import { FrIcon } from '../FrIcon';
import { FrProgressBar } from '../FrProgressBar';
import { FrText } from '../FrText';
import { type FrOptionReader, readOption } from '../../utils/field-options';
import type { FrStepsOrientation } from './types';
import { useFrLabels } from '../FrLabelsProvider/labels';

defineOptions({ name: 'FrSteps' });

const labels = useFrLabels();

// The steps of a process in order, such as a wizard's, each marked done, current or still to
// come, with a connector between them. Picking a step emits its value, unless readonly
const props = defineProps({
  /** Plain values, or objects read through optionLabel and optionValue */
  steps: { type: Array as PropType<readonly unknown[]>, required: true },
  /** The value of the current step */
  modelValue: { type: null as unknown as PropType<unknown>, default: undefined },
  /** The key of each step's label, or a function giving it */
  optionLabel: {
    type: [String, Function] as PropType<FrOptionReader<unknown, string | number>>,
    default: 'label',
  },
  /** The key of each step's value, or a function giving it */
  optionValue: {
    type: [String, Function] as PropType<FrOptionReader<unknown, unknown>>,
    default: 'value',
  },
  /** The key of a line under each step's label, or a function giving it */
  optionDescription: {
    type: [String, Function] as PropType<FrOptionReader<unknown, string | undefined>>,
    default: undefined,
  },
  /** The key of whether each step can't be picked, such as one not yet reached, or a function */
  optionDisabled: {
    type: [String, Function] as PropType<FrOptionReader<unknown, boolean | undefined>>,
    default: undefined,
  },
  /** vertical stacks the steps in a column, each label beside its marker, such as a side rail */
  orientation: {
    type: String as PropType<FrStepsOrientation>,
    default: 'horizontal',
    validator: (value: string) => ['horizontal', 'vertical'].includes(value),
  },
  /** Shows where things are without letting a step be picked, such as a request's progress */
  readonly: { type: Boolean, default: false },
  /** Given, each step gets this followed by its value as its id */
  idPrefix: { type: String, default: undefined },
});

const emit = defineEmits<{
  /** The picked step's value */
  'update:modelValue': [value: unknown];
}>();

function isPlain(step: unknown) {
  return step === null || typeof step !== 'object';
}

function read(step: unknown, reader: FrOptionReader) {
  if (typeof reader === 'function') {
    return reader(step);
  }
  return isPlain(step) ? step : readOption(step, reader);
}

function valueOf(step: unknown) {
  return read(step, props.optionValue as FrOptionReader);
}

function labelOf(step: unknown) {
  return read(step, props.optionLabel as FrOptionReader);
}

function descriptionOf(step: unknown) {
  return readOption(step, props.optionDescription as FrOptionReader | undefined);
}

function disabledOf(step: unknown) {
  return Boolean(readOption(step, props.optionDisabled as FrOptionReader | undefined));
}

const currentIndex = computed(() =>
  props.steps.findIndex((step) => valueOf(step) === props.modelValue),
);

/** done before the current step, current, or to come after it */
function stateOf(index: number) {
  if (index < currentIndex.value) {
    return 'done';
  }
  return index === currentIndex.value ? 'current' : 'to-come';
}

const MARKER_COLORS = { done: 'success', current: 'primary', 'to-come': 'neutral' } as const;
const LABEL_COLORS = { done: 'success', current: 'primary', 'to-come': undefined } as const;

function pick(step: unknown) {
  emit('update:modelValue', valueOf(step));
}
</script>

<!--
  A list of steps, each a button (a div when readonly) holding a 40px FrAvatar marker and its
  label, with an aria-hidden connector between each two: a bar and a chevron in a row, a line in
  a column. Done and to come are told by colour and an icon on screen, so each says it in words
  to screen readers too
-->
<template>
  <div
    class="fr-steps"
    :class="{ 'fr-steps--vertical': props.orientation === 'vertical' }"
    role="list"
  >
    <template v-for="(step, index) in props.steps" :key="String(valueOf(step))">
      <div role="listitem" class="fr-steps__item">
        <component
          :is="props.readonly ? 'div' : 'button'"
          :id="props.idPrefix ? `${props.idPrefix}${valueOf(step)}` : undefined"
          :type="props.readonly ? undefined : 'button'"
          class="fr-steps__step"
          :class="{ 'fr-steps__step--readonly': props.readonly }"
          :disabled="props.readonly ? undefined : disabledOf(step)"
          :aria-current="stateOf(index) === 'current' ? 'step' : undefined"
          v-on="props.readonly ? {} : { click: () => pick(step) }"
        >
          <fr-avatar :size="40" :color="MARKER_COLORS[stateOf(index)]" class="fr-steps__marker">
            <fr-icon v-if="stateOf(index) === 'done'" icon="mdi-check-bold" size="small" />
            <fr-text v-else variant="h6" as="span" weight="bold">{{ index + 1 }}</fr-text>
          </fr-avatar>
          <div class="fr-steps__text">
            <fr-text
              variant="caption"
              as="div"
              :weight="stateOf(index) === 'current' ? 'bold' : 'medium'"
              :color="LABEL_COLORS[stateOf(index)]"
              :muted="stateOf(index) === 'to-come'"
            >
              {{ labelOf(step) }}
            </fr-text>
            <fr-text v-if="descriptionOf(step)" variant="caption" as="div" muted>
              {{ descriptionOf(step) }}
            </fr-text>
            <span v-if="stateOf(index) !== 'current'" class="d-sr-only">
              {{ stateOf(index) === 'done' ? labels.steps.done : labels.steps.toCome }}
            </span>
          </div>
        </component>
      </div>
      <div v-if="index < props.steps.length - 1" class="fr-steps__connector" aria-hidden="true">
        <div
          v-if="props.orientation === 'vertical'"
          class="fr-steps__line"
          :class="{ 'fr-steps__line--done': stateOf(index) === 'done' }"
        />
        <template v-else>
          <fr-progress-bar
            :value="stateOf(index) === 'done' ? 100 : 0"
            :color="stateOf(index) === 'done' ? 'success' : 'grey'"
            :height="3"
          />
          <fr-icon
            icon="mdi-chevron-right"
            size="x-small"
            :color="stateOf(index) === 'done' ? 'success' : 'grey'"
          />
        </template>
      </div>
    </template>
  </div>
</template>

<style src="../../styles/patterns.css"></style>
<style src="../../styles/tokens.css"></style>
<style>
/*
  In a row, the connectors shrink and the labels wrap between words to fit. A row too long even
  then, such as seven steps on a phone, scrolls sideways. Safe centring keeps its start in
  reach, and the padding (taken back by the margin) keeps a focused step's outline clear of the
  scrolling edge
*/
@layer vuetify-components {
  .fr-steps {
    display: flex;
    justify-content: safe center;
    align-items: flex-start;
    gap: 12px;
    overflow-x: auto;
    margin: -6px;
    padding: 6px;
  }

  .fr-steps--vertical {
    flex-direction: column;
    justify-content: flex-start;
    align-items: stretch;
    gap: 4px;
  }
}

/* Positioned, so the words read out in place of colour stay inside a row that scrolls */
.fr-steps__step {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  max-width: 100%;
  border-radius: var(--fr-radius-medium);
  text-align: center;
}

.fr-steps__step:focus-visible {
  outline: var(--fr-focus-ring-width) solid rgb(var(--v-theme-primary));
  outline-offset: 4px;
}

.fr-steps__step--readonly {
  cursor: default;
}

.fr-steps__step:disabled {
  cursor: default;
  opacity: var(--v-disabled-opacity);
}

.fr-steps__marker {
  flex-shrink: 0;
}

/* As tall as a step's marker, so it lines up with the markers' centres; it shrinks to fit a row */
.fr-steps__connector {
  display: flex;
  flex: 0 1 60px;
  align-items: center;
  min-width: 16px;
  height: 40px;
}

.fr-steps__connector > :first-child {
  flex-grow: 1;
}

.fr-steps--vertical .fr-steps__step {
  flex-direction: row;
  gap: 12px;
  text-align: start;
}

/* A line down from each marker's centre to the next */
.fr-steps--vertical .fr-steps__connector {
  flex: 0 0 auto;
  justify-content: center;
  width: 40px;
}

.fr-steps__connector > .fr-steps__line {
  flex-grow: 0;
  width: 2px;
  height: 100%;
  background: rgba(var(--v-theme-on-surface), 0.12);
}

.fr-steps__connector > .fr-steps__line--done {
  background: rgb(var(--v-theme-success));
}
</style>

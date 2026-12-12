<script setup lang="ts">
import { computed, type PropType, useAttrs, useId, type VNode } from 'vue';
import { VIcon } from 'vuetify/components/VIcon';
import { VTab, VTabs } from 'vuetify/components/VTabs';
import { type FrOptionReader, readOption } from '../../utils/field-options';
import type { FrTabsSize } from './types';
import { useFrLabels } from '../FrLabelsProvider/labels';

// Class and style dress the wrapping div; every other attribute goes on to the tabs, under the look
defineOptions({ name: 'FrTabs', inheritAttrs: false });

const labels = useFrLabels();

// A row of folder tabs to pick one of, the selected one in the surface colour and marked in
// primary. Content passed in sits on a panel the selected tab joins onto
const props = defineProps({
  /** Plain values, or objects read through optionLabel and optionValue */
  options: { type: Array as PropType<readonly unknown[]>, required: true },
  /** The key of each option's label, or a function giving it */
  optionLabel: {
    type: [String, Function] as PropType<FrOptionReader<unknown, string | number>>,
    default: 'label',
  },
  /** The key of each option's value, or a function giving it */
  optionValue: {
    type: [String, Function] as PropType<FrOptionReader<unknown, unknown>>,
    default: 'value',
  },
  /** The key of whether each option's tab can't be picked, or a function giving it */
  optionDisabled: {
    type: [String, Function] as PropType<FrOptionReader<unknown, boolean | undefined>>,
    default: undefined,
  },
  /**
   * The key of whether each option's tab has a close button, or a function giving it. Delete
   * closes it too; the tabs emit close with its value and leave removing it to the caller
   */
  optionClosable: {
    type: [String, Function] as PropType<FrOptionReader<unknown, boolean | undefined>>,
    default: undefined,
  },
  /** The close button's name, followed by the tab's label */
  closeLabel: { type: String, default: undefined },
  /** What the tabs choose between, for assistive technology, such as Approval status */
  label: { type: String, default: undefined },
  /** Given, each tab's id is this followed by its option's value */
  idPrefix: { type: String, default: undefined },
  /** small: lower, narrower tabs and a tighter panel */
  size: {
    type: String as PropType<FrTabsSize>,
    default: undefined,
    validator: (value: string) => ['small'].includes(value),
  },
  /**
   * As tall as what holds it, the panel taking what the tabs leave and what it holds filling the
   * panel, such as in a fitted FrSidebar
   */
  fill: { type: Boolean, default: false },
});

const emit = defineEmits<{
  /** A closable tab's value, when its close button is clicked or Delete is pressed on it */
  close: [value: unknown];
}>();

/** The selected tab's value. VTabs selects the first tab while it is empty */
const model = defineModel<unknown>();

const slots = defineSlots<{
  /** A tab's content, in place of its label */
  option?: (scope: { option: unknown; index: number }) => VNode[];
  /** On the panel under the tabs: the selected tab's content, given its value as `tab` */
  default?: (scope: { tab: unknown }) => VNode[];
}>();

const attrs = useAttrs();
const id = useId();
const panelId = `${id}-panel`;

const tabsAttrs = computed(() => {
  const rest: Record<string, unknown> = { ...attrs };
  delete rest.class;
  delete rest.style;
  return rest;
});

function isPlain(option: unknown) {
  return option === null || typeof option !== 'object';
}

function read(option: unknown, reader: FrOptionReader) {
  if (typeof reader === 'function') {
    return reader(option);
  }
  return isPlain(option) ? option : readOption(option, reader);
}

function labelOf(option: unknown) {
  return read(option, props.optionLabel as FrOptionReader);
}

function valueOf(option: unknown) {
  return read(option, props.optionValue as FrOptionReader);
}

function disabledOf(option: unknown) {
  return Boolean(readOption(option, props.optionDisabled as FrOptionReader | undefined));
}

function closableOf(option: unknown) {
  return Boolean(readOption(option, props.optionClosable as FrOptionReader | undefined));
}

/** The caller's id when there is an idPrefix, else one of the tabs' own, so the panel is named */
function tabId(option: unknown, index: number) {
  return props.idPrefix === undefined
    ? `${id}-tab-${index}`
    : `${props.idPrefix}${String(valueOf(option))}`;
}

const selectedTabId = computed(() => {
  const index = props.options.findIndex((option) => valueOf(option) === model.value);
  return index === -1 ? undefined : tabId(props.options[index], index);
});

function close(option: unknown) {
  emit('close', valueOf(option));
}
</script>

<!--
  A div holding one VTabs and, given a default slot, the panel. Unselected tabs are filled a
  shade off the surface, towards the text colour, so they stand out from the page on any theme;
  the selected one is in the surface colour, as the panel is, and joins it. It has primary text
  and a primary bar along its top edge in place of Vuetify's slider, which would sit on the join. The caller's attributes (align-tabs, grow...)
  go onto VTabs before the look. The close button is no tab stop of its own: a button inside a
  tab is read out badly, so the keyboard closes a tab with Delete
-->
<template>
  <div
    class="fr-tabs"
    :class="[
      attrs.class,
      {
        'fr-tabs--small': props.size === 'small',
        'fr-tabs--with-panel': slots.default,
        'fr-tabs--fill': props.fill,
      },
    ]"
    :style="attrs.style as never"
  >
    <v-tabs
      v-bind="tabsAttrs"
      v-model="model"
      :density="props.size === 'small' ? 'compact' : 'default'"
      :aria-label="props.label"
    >
      <v-tab
        v-for="(option, index) in props.options"
        :id="tabId(option, index)"
        :key="String(valueOf(option))"
        :value="valueOf(option)"
        :disabled="disabledOf(option)"
        :aria-controls="slots.default ? panelId : undefined"
        @keydown.delete="closableOf(option) && close(option)"
      >
        <slot name="option" :option="option" :index="index">{{ labelOf(option) }}</slot>
        <span
          v-if="closableOf(option)"
          :id="props.idPrefix === undefined ? undefined : `${tabId(option, index)}-close`"
          class="fr-tabs__close"
          role="button"
          :aria-label="`${props.closeLabel ?? labels.tabs.close} ${labelOf(option)}`"
          @click.stop="close(option)"
        >
          <v-icon icon="mdi-close" size="small" />
        </span>
      </v-tab>
    </v-tabs>
    <div
      v-if="slots.default"
      :id="panelId"
      class="fr-tabs__panel"
      role="tabpanel"
      :aria-labelledby="selectedTabId"
    >
      <slot :tab="model" />
    </div>
  </div>
</template>

<style src="../../styles/patterns.css"></style>
<style src="../../styles/tokens.css"></style>
<style>
.fr-tabs > .v-tabs {
  height: auto;
}

.fr-tabs .v-tab.v-btn {
  /* Towards the text colour, not the background: on some themes the two are the same */
  background-color: color-mix(
    in srgb,
    rgb(var(--v-theme-on-surface)) 8%,
    rgb(var(--v-theme-surface))
  );
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
  border-radius: var(--fr-radius-small) var(--fr-radius-small) 0 0;
  margin-inline-end: 8px;
  text-transform: none;
  letter-spacing: normal;
  min-width: 160px;
  font-size: 0.875rem;
  padding: 0 24px;
  height: 48px;
}

.fr-tabs--small .v-tab.v-btn {
  min-width: 112px;
  font-size: 0.8rem;
  padding: 0 16px;
  height: 36px;
}

.fr-tabs .v-tab--selected.v-btn {
  background-color: rgb(var(--v-theme-surface));
  color: rgb(var(--v-theme-primary));
  box-shadow: inset 0 3px 0 rgb(var(--v-theme-primary));
}

/* The selected tab is told by its fill and bar, so the hover and press overlay does not stay on
   it */
.fr-tabs .v-tab--selected > .v-btn__overlay {
  opacity: 0;
}

.fr-tabs .v-tab__slider {
  display: none;
}

.fr-tabs__close {
  display: inline-flex;
  margin-inline: 8px -8px;
  border-radius: 50%;
  opacity: 0.7;
}

.fr-tabs__close:hover {
  opacity: 1;
}

.fr-tabs__panel {
  background-color: rgb(var(--v-theme-surface));
  color: rgb(var(--v-theme-on-surface));
  /* Square where the first tab joins it */
  border-radius: 0 var(--fr-radius-small) var(--fr-radius-small);
  padding: 24px;
}

.fr-tabs--small > .fr-tabs__panel {
  padding: 16px;
}

/* In Vuetify's components layer, so a caller's utility classes (d-none ...) win */
@layer vuetify-components {
  .fr-tabs--fill {
    height: 100%;
    min-height: 0;
  }
}

.fr-tabs--fill > .v-tabs {
  flex-shrink: 0;
}

/* The panel and its content fill the rest (see patterns.css) */
.fr-tabs--fill > .fr-tabs__panel {
  flex: 1 1 0;
  min-height: 0;
}

.fr-tabs--fill > .fr-tabs__panel > * {
  min-height: 0;
}
</style>

<script setup lang="ts">
import { computed, type PropType, ref, type VNode } from 'vue';
import { VAutocomplete } from 'vuetify/components/VAutocomplete';
import { VCombobox } from 'vuetify/components/VCombobox';
import { VListItem } from 'vuetify/components/VList';
import { VProgressCircular } from 'vuetify/components/VProgressCircular';
import { Intersect as vIntersect } from 'vuetify/directives';
import { FrFieldGroup } from '../FrFieldGroup';
import { FieldClearIcon } from '../../utils/field-clear';
import {
  fieldLook,
  type FrFieldRule,
  type FrFieldSize,
  LABEL_POSITION_PROP,
  LABEL_PROPS,
  useFieldLabelling,
} from '../../utils/field-labelling';
import { FieldInsideLabel } from '../../utils/field-inside-label';
import { OPTION_PROPS, optionItemProps } from '../../utils/field-options';
import { requiredRules } from '../../utils/required-rules';
import { useFrLabels } from '../FrLabelsProvider/labels';

defineOptions({ name: 'FrAutocomplete', inheritAttrs: false });

const labels = useFrLabels();

type VAutocompleteProps = InstanceType<typeof VAutocomplete>['$props'];

const props = defineProps({
  ...LABEL_PROPS,
  ...LABEL_POSITION_PROP,
  ...OPTION_PROPS,
  /** The chosen option's value, the option itself with returnObject, or an array with multiple */
  modelValue: { type: null as unknown as PropType<unknown>, default: undefined },
  /**
   * The key of the section each option lists under, headed by it in the menu. Sections keep the
   * order they first appear in, and one shows only while some option in it matches what is
   * typed. An option without one lists unheaded
   */
  optionGroup: { type: String, default: undefined },
  /**
   * Whether an option matches what was typed, given the text and the option; unset, an option
   * matches when its label (or description) contains the text
   */
  filter: {
    type: Function as PropType<(text: string, option: unknown) => boolean>,
    default: undefined,
  },
  /** Accept typed text that matches no option, modelled as the text itself */
  allowCustom: { type: Boolean, default: false },
  placeholder: { type: String, default: undefined },
  /** Shown under the field while it has focus, or always with persistentHint */
  hint: { type: String, default: undefined },
  persistentHint: { type: Boolean, default: false },
  /** An mdi icon at the start of the field */
  icon: { type: String, default: undefined },
  clearable: { type: Boolean, default: false },
  /** Shows a progress bar along the bottom of the field, such as while options load */
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  /** A message shown under the field in place of the hint; marks the field invalid */
  error: { type: String, default: undefined },
  /** Marks the field invalid without a message */
  invalid: { type: Boolean, default: false },
  /**
   * Says so under the field once it is left empty, marks the label, and makes an enclosing form
   * invalid
   */
  required: { type: Boolean, default: false },
  /** Vuetify rules, checked after required */
  rules: { type: Array as PropType<readonly FrFieldRule[]>, default: () => [] },
  /** More options can be fetched: scrolling to the end of the menu emits load-more */
  hasMore: { type: Boolean, default: false },
  /** Lands on the input; generated when not given, so the label can point at it */
  id: { type: String, default: undefined },
  /** 'small' and unset are compact, 'small' with a small label; 'large' is comfortable */
  size: {
    type: String as PropType<FrFieldSize>,
    default: undefined,
    validator: (value: string) => ['small', 'large'].includes(value),
  },
});

const emit = defineEmits<{
  /** The chosen value, option or array, or the typed text with allowCustom; null once cleared */
  'update:modelValue': [value: unknown];
  /** The viewer typed, with the text, for options fetched by what was typed */
  search: [text: string];
  /** The viewer scrolled to the end of the menu while hasMore is set */
  loadMore: [];
}>();

defineSlots<{
  /** An option's row in the menu: the content goes where its label would */
  option?: (scope: { option: unknown; index: number }) => VNode[];
}>();

/** A section heading among the options, so the readers never hand one to the caller's functions */
interface Section {
  type: 'subheader';
  section: true;
  title: string;
}

const isSection = (item: unknown): item is Section =>
  typeof item === 'object' && item !== null && (item as Partial<Section>).section === true;

// With optionGroup, a heading before each section's first option, its options gathered after it
const groupedOptions = computed(() => {
  const key = props.optionGroup;
  if (!key) {
    return props.options;
  }
  const sections = new Map<string, unknown[]>();
  for (const option of props.options) {
    const group = String((option as Record<string, unknown> | null)?.[key] ?? '');
    sections.set(group, [...(sections.get(group) ?? []), option]);
  }
  return [...sections].flatMap(([group, options]) => {
    if (!group) {
      return options;
    }
    const heading: Record<string, unknown> = { type: 'subheader', section: true, title: group };
    // A label key reads the heading's title from the heading itself
    if (typeof props.optionLabel === 'string') {
      heading[props.optionLabel] = group;
    }
    return [heading, ...options];
  });
});

const itemTitle = computed(() => {
  const label = props.optionLabel;
  return typeof label === 'function'
    ? (item: unknown) => (isSection(item) ? item.title : label(item))
    : label;
});

const itemProps = computed(() => {
  const read = optionItemProps(props);
  return read && ((item: unknown) => (isSection(item) ? {} : read(item)));
});

// Typing searches the description too, which item-props puts in each item's subtitle
const filterKeys = computed(() =>
  props.optionDescription === undefined ? undefined : ['title', 'props.subtitle'],
);

const customFilter = computed<VAutocompleteProps['customFilter']>(() => {
  const filter = props.filter;
  return (
    filter && ((_value: string, text: string, item?: { raw: unknown }) => filter(text, item?.raw))
  );
});

// Names the list when there is no label above the field to name it
const listProps = computed(
  () =>
    ({
      'aria-label': props.label || props.placeholder || labels.value.options,
    }) as VAutocompleteProps['listProps'],
);

const field = ref<InstanceType<typeof VAutocomplete> | null>(null);
const { fieldId, groupAttrs, fieldAttrs, insideLabel } = useFieldLabelling(props, field, {
  canBeInside: true,
});

function onEndSeen(isIntersecting: boolean) {
  if (isIntersecting) {
    emit('loadMore');
  }
}

defineExpose({
  /** Moves focus into the field */
  focus: () => field.value?.focus(),
});
</script>

<!--
  The label, description and required mark go above the field through FrFieldGroup, and the
  menu's list is labelled by that label too: Vuetify points it at <id>-label, which is the
  group's label, or Vuetify's own when the label is inside. With allow-custom the field is a VCombobox, which keeps typed text. The caller's
  class and style land on the group; its other attributes go on to the field, before the look,
  so the look always wins. The menu is <id>-menu, where the acceptance drivers find its options,
  and the combobox's aria-controls names it: Vuetify's own points at menu-<uid>, an id no element
  has
-->
<template>
  <fr-field-group v-bind="groupAttrs" class="fr-autocomplete">
    <component
      :is="allowCustom ? VCombobox : VAutocomplete"
      v-bind="{ ...fieldAttrs, ...fieldLook(size) }"
      :id="fieldId"
      ref="field"
      class="fr-field"
      :model-value="modelValue"
      :items="groupedOptions"
      :item-title="itemTitle"
      :item-value="optionValue"
      :item-props="itemProps"
      :return-object="returnObject"
      :filter-keys="filterKeys"
      :custom-filter="customFilter"
      :multiple="multiple"
      :chips="multiple && chips"
      :closable-chips="multiple && chips && removableChips"
      :placeholder="placeholder"
      :hint="hint"
      :persistent-hint="persistentHint"
      :prepend-inner-icon="icon"
      :clearable="clearable"
      :loading="loading"
      :disabled="disabled"
      :readonly="readonly"
      :error-messages="error ? [error] : []"
      :error="invalid"
      :rules="[...requiredRules(required), ...rules]"
      :menu-props="{ id: `${fieldId}-menu` }"
      :aria-controls="`${fieldId}-menu`"
      :list-props="listProps"
      :no-data-text="emptyText"
      hide-details="auto"
      @update:model-value="(value: unknown) => emit('update:modelValue', value)"
      @update:search="(text: string) => emit('search', text)"
    >
      <template v-if="clearable" #clear="{ props: clearActions }">
        <field-clear-icon :label="label" :actions="clearActions" />
      </template>
      <template v-if="$slots.option" #item="{ item, index, props: rowProps }">
        <v-list-item v-bind="rowProps" role="option">
          <template #title>
            <slot name="option" :option="item" :index="index" />
          </template>
        </v-list-item>
      </template>
      <template v-if="hasMore" #append-item>
        <div v-intersect="onEndSeen" class="d-flex justify-center pa-2">
          <v-progress-circular indeterminate size="20" width="2" />
        </div>
      </template>
      <template v-if="insideLabel" #label>
        <field-inside-label v-bind="insideLabel" />
      </template>
    </component>
  </fr-field-group>
</template>

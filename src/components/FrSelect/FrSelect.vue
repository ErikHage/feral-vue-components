<script setup lang="ts">
import { computed, type PropType, ref, type VNode } from 'vue';
import { VListItem } from 'vuetify/components/VList';
import { VSelect } from 'vuetify/components/VSelect';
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

defineOptions({ name: 'FrSelect', inheritAttrs: false });

const labels = useFrLabels();

type VSelectProps = InstanceType<typeof VSelect>['$props'];

const props = defineProps({
  ...LABEL_PROPS,
  ...LABEL_POSITION_PROP,
  ...OPTION_PROPS,
  /** The chosen option's value, the option itself with returnObject, or an array with multiple */
  modelValue: { type: null as unknown as PropType<unknown>, default: undefined },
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
  /** The chosen value, option or array; null once cleared */
  'update:modelValue': [value: unknown];
}>();

defineSlots<{
  /** How a chosen option shows in the field, in place of its label */
  selection?: (scope: { option: unknown; index: number }) => VNode[];
  /** An option's row in the menu: the content goes where its label would */
  option?: (scope: { option: unknown; index: number }) => VNode[];
}>();

const field = ref<InstanceType<typeof VSelect> | null>(null);
const { fieldId, groupAttrs, fieldAttrs, insideLabel } = useFieldLabelling(props, field, {
  canBeInside: true,
});
const itemProps = computed(() => optionItemProps(props));
// Names the list when there is no label above the field to name it
const listProps = computed(
  () =>
    ({
      'aria-label': props.label || props.placeholder || labels.value.options,
    }) as VSelectProps['listProps'],
);

defineExpose({
  /** Moves focus into the field */
  focus: () => field.value?.focus(),
});
</script>

<!--
  The label, description and required mark go above the field through FrFieldGroup, and the
  menu's list is labelled by that label too: Vuetify points it at <id>-label, which is the
  group's label, or Vuetify's own when the label is inside. The caller's class and style land on the group; its other attributes go on to
  VSelect, before the look, so the look always wins. The menu is <id>-menu, and the combobox's
  aria-controls names it: Vuetify's own points at menu-<uid>, an id no element has
-->
<template>
  <fr-field-group v-bind="groupAttrs" class="fr-select">
    <v-select
      v-bind="{ ...fieldAttrs, ...fieldLook(size) }"
      :id="fieldId"
      ref="field"
      class="fr-field"
      :model-value="modelValue"
      :items="options"
      :item-title="optionLabel"
      :item-value="optionValue"
      :item-props="itemProps"
      :return-object="returnObject"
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
    >
      <template v-if="clearable" #clear="{ props: clearActions }">
        <field-clear-icon :label="label" :actions="clearActions" />
      </template>
      <template v-if="$slots.selection" #selection="{ item, index }">
        <slot name="selection" :option="item" :index="index" />
      </template>
      <template v-if="$slots.option" #item="{ item, index, props: rowProps }">
        <v-list-item v-bind="rowProps" role="option">
          <template #title>
            <slot name="option" :option="item" :index="index" />
          </template>
        </v-list-item>
      </template>
      <template v-if="insideLabel" #label>
        <field-inside-label v-bind="insideLabel" />
      </template>
    </v-select>
  </fr-field-group>
</template>

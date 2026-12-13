<script setup lang="ts">
import { computed, type PropType, ref } from 'vue';
import { VColorPicker } from 'vuetify/components/VColorPicker';
import { VMenu } from 'vuetify/components/VMenu';
import { VTextField } from 'vuetify/components/VTextField';
import { FrFieldGroup } from '../FrFieldGroup';
import {
  fieldLook,
  type FrFieldRule,
  type FrFieldSize,
  LABEL_POSITION_PROP,
  LABEL_PROPS,
  useFieldLabelling,
} from '../../utils/field-labelling';
import { FieldInsideLabel } from '../../utils/field-inside-label';
import { FieldClearIcon } from '../../utils/field-clear';
import { requiredRules } from '../../utils/required-rules';
import { HEX_COLOR, hexColorRules } from './hex';
import { useFrLabels } from '../FrLabelsProvider/labels';

defineOptions({ name: 'FrColorField', inheritAttrs: false });

const labels = useFrLabels();

// A colour typed as hex (#rgb or #rrggbb), or picked from the swatch at the start of the field
const props = defineProps({
  ...LABEL_PROPS,
  ...LABEL_POSITION_PROP,
  /** The colour as typed, or as picked: #rrggbb in lower case */
  modelValue: { type: String as PropType<string | null>, default: undefined },
  placeholder: { type: String, default: undefined },
  /** Shown under the field while it has focus, or always with persistentHint */
  hint: { type: String, default: undefined },
  persistentHint: { type: Boolean, default: false },
  /** A message shown under the field in place of the hint; marks the field invalid */
  error: { type: String, default: undefined },
  /** Marks the field invalid without a message */
  invalid: { type: Boolean, default: false },
  clearable: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  /**
   * Says so under the field once it is left empty, marks the label, and makes an enclosing form
   * invalid
   */
  required: { type: Boolean, default: false },
  /** Vuetify rules, checked after required and the field's own check that the value is a colour */
  rules: { type: Array as PropType<readonly FrFieldRule[]>, default: () => [] },
  /** Lands on the input, and <id>-swatch on the swatch that opens the picker; generated when not given */
  id: { type: String, default: undefined },
  /** 'small' and unset are compact, 'small' with a small label; 'large' is comfortable */
  size: {
    type: String as PropType<FrFieldSize>,
    default: undefined,
    validator: (value: string) => ['small', 'large'].includes(value),
  },
});

const emit = defineEmits<{
  /** The text as typed, a picked colour as #rrggbb, or null once cleared */
  'update:modelValue': [value: string | null];
}>();

const field = ref<InstanceType<typeof VTextField> | null>(null);
const open = ref(false);
const { fieldId, groupAttrs, fieldAttrs, insideLabel } = useFieldLabelling(props, field, {
  canBeInside: true,
});

// The swatch shows the typed colour once it is one
const swatch = computed(() =>
  props.modelValue && HEX_COLOR.test(props.modelValue) ? props.modelValue : undefined,
);

const swatchLabel = computed(() => labels.value.colorField.pick(props.label || undefined));

function pick(value: unknown) {
  if (typeof value === 'string') {
    emit('update:modelValue', value.substring(0, 7).toLowerCase());
  }
}

defineExpose({
  /** Moves focus into the input */
  focus: () => field.value?.focus(),
});
</script>

<!--
  The label, description and required mark go above the field through FrFieldGroup, or the
  label inside it, as FrTextField's do. The caller's class and style land on that group; its other attributes go on
  to VTextField, before the look, so the look always wins. The swatch at the start of the field
  is a button of its own, opening the picker in a menu that stays open while colours are tried
-->
<template>
  <fr-field-group v-bind="groupAttrs" class="fr-color-field">
    <v-text-field
      v-bind="{ ...fieldAttrs, ...fieldLook(size) }"
      :id="fieldId"
      ref="field"
      class="fr-field"
      :model-value="modelValue"
      :placeholder="placeholder"
      :hint="hint"
      :persistent-hint="persistentHint"
      :rules="[...requiredRules(required), ...hexColorRules, ...rules]"
      :error-messages="error ? [error] : []"
      :error="invalid"
      :clearable="clearable"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      autocomplete="off"
      spellcheck="false"
      hide-details="auto"
      @update:model-value="(value: string | null) => emit('update:modelValue', value)"
    >
      <template #prepend-inner>
        <v-menu v-model="open" :close-on-content-click="false" :disabled="disabled || readonly">
          <template #activator="{ props: menuProps }">
            <button
              v-bind="menuProps"
              :id="`${fieldId}-swatch`"
              type="button"
              class="fr-color-field__swatch"
              :class="{ 'fr-color-field__swatch--empty': !swatch }"
              :style="{ backgroundColor: swatch }"
              :disabled="disabled || readonly"
              :aria-label="swatchLabel"
            />
          </template>
          <v-color-picker
            :model-value="swatch ?? '#000000'"
            :modes="['hex']"
            @update:model-value="pick"
          />
        </v-menu>
      </template>
      <template v-if="clearable" #clear="{ props: clearActions }">
        <field-clear-icon :label="label" :actions="clearActions" />
      </template>
      <template v-if="insideLabel" #label>
        <field-inside-label v-bind="insideLabel" />
      </template>
    </v-text-field>
  </fr-field-group>
</template>

<style src="../../styles/tokens.css"></style>
<style>
@layer vuetify-components {
  .fr-color-field__swatch {
    flex: 0 0 auto;
    width: 24px;
    height: 24px;
    margin-inline-end: 8px;
    padding: 0;
    /* The colour is set inline, which wins over this */
    background-color: transparent;
    border: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
    border-radius: var(--fr-radius-small);
    cursor: pointer;
  }

  /* No colour yet: a diagonal line through an empty box */
  .fr-color-field__swatch--empty {
    background-image: linear-gradient(
      45deg,
      transparent 45%,
      rgba(var(--v-border-color), 0.4) 50%,
      transparent 55%
    );
  }

  .fr-color-field__swatch:disabled {
    cursor: default;
  }

  .fr-color-field__swatch:focus-visible {
    outline: var(--fr-focus-ring-width) solid rgb(var(--v-theme-primary));
    outline-offset: 2px;
  }
}
</style>

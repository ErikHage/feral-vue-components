<script setup lang="ts">
import { computed, type PropType, useId, type VNode } from 'vue';
import { VIcon } from 'vuetify/components/VIcon';
import { vuetifyColor } from '../../utils/colors';
import type { FrFieldGroupIconColor, FrFieldGroupSize } from './types';

defineOptions({ name: 'FrFieldGroup' });

const props = defineProps({
  /** The label above the field */
  label: { type: String, default: undefined },
  /** The id of the one field the label is for, so clicking the label focuses it */
  fieldId: { type: String, default: undefined },
  /**
   * The label's id, for a component that points at it with aria-labelledby. Unset, the label
   * gets an id of its own
   */
  labelId: { type: String, default: undefined },
  /** The description's id, as labelId is the label's */
  descriptionId: { type: String, default: undefined },
  /** Given, the content is wrapped in a div with this id */
  boxId: { type: String, default: undefined },
  /** A line of help under the label; the description slot replaces it */
  description: { type: String, default: undefined },
  /** Marks the label with an asterisk, hidden from assistive technology */
  required: { type: Boolean, default: false },
  /** An icon before the label, as an mdi name */
  icon: { type: String, default: undefined },
  /** The icon's colour, one of the tones; unset, it takes the label's colour */
  iconColor: {
    type: String as PropType<FrFieldGroupIconColor>,
    default: undefined,
    validator: (value: string) =>
      ['primary', 'success', 'info', 'warning', 'danger'].includes(value),
  },
  /** 'small' for a smaller label with less space under it; 'large', or unset, the standard one */
  size: {
    type: String as PropType<FrFieldGroupSize>,
    default: undefined,
    validator: (value: string) => ['small', 'large'].includes(value),
  },
});

const slots = defineSlots<{
  /** The help under the label, in place of the description prop */
  description?: () => VNode[];
  /** The field, or the fields of a group */
  default?: () => VNode[];
}>();

// Ids unique on the page, unless the caller gives its own, so a field can point at the label and
// description with aria-labelledby or aria-describedby
const id = useId();
const labelId = computed(() => props.labelId ?? `${id}-label`);
const descriptionId = computed(() => props.descriptionId ?? `${id}-description`);

const hasDescription = computed(() => Boolean(props.description || slots.description));
</script>

<!--
  A label above a field, with an optional icon, required mark and description under it. Use it
  directly only to label a group of fields, such as an hour and a minute picker; single fields
  (FrTextField, FrTextArea...) build it in. The caller's attributes fall through onto the root div.
  field-group and its modifiers are the class names before 1.0.2, kept until 2.0
-->
<template>
  <div class="fr-field-group field-group">
    <label
      v-if="label"
      :id="labelId"
      :for="fieldId"
      class="d-flex align-center text-high-emphasis"
      :class="[
        size === 'small'
          ? 'text-body-small font-weight-medium'
          : 'text-body-medium font-weight-semibold',
        size === 'small' || hasDescription ? 'mb-1' : 'mb-2',
      ]"
    >
      <v-icon v-if="icon" :icon="icon" :color="vuetifyColor(iconColor)" size="small" class="mr-2" />
      {{ label }}<span v-if="required" aria-hidden="true">&nbsp;*</span>
    </label>
    <p
      v-if="hasDescription"
      :id="descriptionId"
      class="fr-field-group__description field-group__description text-body-small text-medium-emphasis mb-2"
    >
      <slot name="description">{{ description }}</slot>
    </p>
    <div v-if="boxId" :id="boxId">
      <slot />
    </div>
    <slot v-else />
  </div>
</template>

<!--
  Not scoped: fr-field-group--field goes on the fields placed in the default slot by the components
  that build on FrFieldGroup, and scoped styles would not reach them
-->
<style>
/*
  The description has no margin of its own: Vuetify 4 leaves the browser's on a p. Its mb-2 and
  the label's mb-1 set the spacing
*/
@layer vuetify-components {
  .fr-field-group__description {
    margin: 0;
  }
}

/* field-group--field is its name before 1.0.2, which callers may still give their own fields */
.fr-field-group--field,
.field-group--field {
  flex: 1 1 auto;
  min-width: 0;
}
</style>

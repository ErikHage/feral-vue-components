<script setup lang="ts">
import type { PropType } from 'vue';
import { FrBtn, type FrBtnColor, type FrBtnSize } from '../FrBtn';

// The caller's attributes are bound before the look, so the look wins over them
defineOptions({ name: 'FrIconBtn', inheritAttrs: false });

const props = defineProps({
  /** The icon shown, such as `mdi-pencil` */
  icon: { type: String, required: true },
  /** What the button does, read out in place of the icon: `Edit Tomato` */
  label: { type: String, required: true },
  /** neutral unless set */
  color: {
    type: String as PropType<FrBtnColor>,
    default: 'neutral',
    validator: (value: string) =>
      ['primary', 'neutral', 'success', 'info', 'warning', 'danger', 'contrast'].includes(value),
  },
  /** small unless set */
  size: {
    type: String as PropType<FrBtnSize>,
    default: 'small',
    validator: (value: string) => ['x-small', 'small', 'large'].includes(value),
  },
  disabled: { type: Boolean, default: false },
});
</script>

<!--
  A quiet FrBtn showing only an icon, named for screen readers by `label`: a text button, neutral
  and small unless told otherwise, as an edit or delete in a table's row. The caller's other
  attributes (id, to, @click...) go on to the FrBtn first
-->
<template>
  <fr-btn
    v-bind="$attrs"
    class="fr-icon-btn"
    variant="text"
    :icon="props.icon"
    :aria-label="props.label"
    :color="props.color"
    :size="props.size"
    :disabled="props.disabled"
  />
</template>

<script setup lang="ts">
import type { PropType, VNode } from 'vue';
import { VAlert, VAlertTitle } from 'vuetify/components/VAlert';
import type { FrAlertSize, FrAlertType } from './types';

// The caller's attributes are bound before the look, so the look wins over them
defineOptions({ name: 'FrAlert', inheritAttrs: false });

// A message in a tinted box, coloured by its type
const props = defineProps({
  /** Sets its colour and icon. info if not given */
  color: {
    type: String as PropType<FrAlertType>,
    default: undefined,
    validator: (value: string) => ['success', 'info', 'warning', 'danger'].includes(value),
  },
  /** Deprecated, kept until 2.0: use color. color wins when both are given */
  type: {
    type: String as PropType<FrAlertType>,
    default: 'info',
    validator: (value: string) => ['success', 'info', 'warning', 'danger'].includes(value),
  },
  title: { type: String, default: undefined },
  /** The message; use the default slot for richer content */
  text: { type: String, default: undefined },
  /**
   * Read out as soon as it appears, as Vuetify does for every alert; off for a note that is part
   * of the page from the start, such as an explanation above a form
   */
  live: { type: Boolean, default: true },
  /** 'small' for a compact alert; unset, the standard height */
  size: {
    type: String as PropType<FrAlertSize>,
    default: undefined,
    validator: (value: string) => ['small'].includes(value),
  },
  /** An mdi icon in place of the type's own */
  icon: { type: String, default: undefined },
  /** Gives the alert a close button; clicking it hides the alert and emits close */
  closable: { type: Boolean, default: false },
});

/** Whether the alert shows; closing it sets this to false */
const shown = defineModel<boolean>({ default: true });

const emit = defineEmits<{ close: [] }>();

defineSlots<{
  /** The alert's title. Falls back to the `title` prop */
  title?: () => VNode[];
  /** The message, below the title. Falls back to the `text` prop */
  default?: () => VNode[];
  /** Beside the message on the right, before the close button, such as a Retry button */
  action?: () => VNode[];
}>();

/** The Vuetify type each alert type is drawn as: the feral themes call danger `error` */
const VUETIFY_TYPES = {
  success: 'success',
  info: 'info',
  warning: 'warning',
  danger: 'error',
} as const satisfies Record<FrAlertType, string>;
</script>

<!--
  One VAlert, tonal and rounded. Its slots are FrAlert's own, so content never needs a Vuetify
  component around it. The caller's other attributes (id, class...) are bound onto it first
-->
<template>
  <v-alert
    v-bind="$attrs"
    v-model="shown"
    class="fr-alert text-body-medium"
    :type="VUETIFY_TYPES[props.color ?? props.type]"
    variant="tonal"
    rounded="lg"
    :density="props.size === 'small' ? 'compact' : 'default'"
    :icon="props.icon"
    :closable="props.closable"
    :role="props.live ? 'alert' : 'note'"
    @click:close="emit('close')"
  >
    <v-alert-title v-if="$slots.title || props.title != null">
      <slot name="title">{{ props.title }}</slot>
    </v-alert-title>
    <slot>{{ props.text }}</slot>
    <!-- Only when given: VAlert renders its append area whenever the slot exists -->
    <template v-if="$slots.action" #append>
      <slot name="action" />
    </template>
  </v-alert>
</template>

<script setup lang="ts">
import type { PropType, Ref, VNode } from 'vue';
import { VMenu } from 'vuetify/components/VMenu';
import { FrDivider } from '../FrDivider';
import { FrList } from '../FrList';
import { FrListItem } from '../FrListItem';
import type {
  FrMenuActivatorScope,
  FrMenuItem,
  FrMenuLocation,
  FrMenuOption,
  FrMenuPosition,
} from './types';

// The caller's attributes (an id, open-on-hover...) are bound before the look, so the look wins
defineOptions({ name: 'FrMenu', inheritAttrs: false });

// A panel that opens from its activator: a list of items to choose from, or any content in the default slot
const props = defineProps({
  /**
   * Whether it is open; optional, as the activator opens and closes it. Only bound when given, or
   * the menu would wait on the host to open it
   */
  modelValue: { type: Boolean, default: undefined },
  location: {
    type: String as PropType<FrMenuLocation>,
    default: 'bottom-start',
    validator: (value: string) =>
      [
        'bottom',
        'bottom-start',
        'bottom-end',
        'top',
        'top-start',
        'top-end',
        'left',
        'right',
      ].includes(value),
  },
  /**
   * A point on the page to open at in place of beside the activator, such as where the viewer
   * right-clicked
   */
  position: { type: Object as PropType<FrMenuPosition>, default: undefined },
  /** Clicking inside does not close it, as a panel of controls wants */
  keepOpen: { type: Boolean, default: false },
  /** The choices, and lines between groups of them, shown when there is no default slot */
  items: { type: Array as PropType<FrMenuItem[]>, default: () => [] },
  /** The value of the item to mark as current */
  selected: { type: [String, Number], default: undefined },
  /** Each item's id is this followed by its value */
  idPrefix: { type: String, default: undefined },
  /** The list's least width, in pixels or any CSS length */
  width: { type: [Number, String], default: undefined },
});

const emit = defineEmits<{
  'update:modelValue': [open: boolean];
  /** An item was chosen, with its value */
  select: [value: string | number];
}>();

defineSlots<{
  /** What opens the menu: bind `props` onto it */
  activator?: (scope: FrMenuActivatorScope) => VNode[];
  /** The menu, in place of the list of `items`; set `isActive.value = false` to close it */
  default?: (scope: { isActive: Ref<boolean> }) => VNode[];
}>();

function isDivider(item: FrMenuItem): item is { divider: true } {
  return 'divider' in item && item.divider;
}

function optionId(item: FrMenuOption): string | undefined {
  return props.idPrefix === undefined ? undefined : `${props.idPrefix}${item.value}`;
}
</script>

<!--
  The activator's slot and the default slot are passed on only when given: without an activator,
  the menu opens at `position` (or the caller's `target`) through v-model, and without a default
  slot it shows the list of `items`
-->
<template>
  <v-menu
    v-bind="{
      ...$attrs,
      ...(props.modelValue === undefined ? {} : { modelValue: props.modelValue }),
    }"
    class="fr-menu"
    :location="props.location.replace('-', ' ') as never"
    :target="props.position ? [props.position.x, props.position.y] : ($attrs.target as never)"
    :close-on-content-click="!props.keepOpen"
    @update:model-value="(open: boolean) => emit('update:modelValue', open)"
  >
    <template v-if="$slots.activator" #activator="{ props: activatorProps, isActive }">
      <slot name="activator" :props="activatorProps" :is-active="isActive" />
    </template>
    <template #default="{ isActive }">
      <slot :is-active="isActive">
        <fr-list nav :min-width="props.width">
          <template v-for="(item, index) in props.items" :key="index">
            <fr-divider v-if="isDivider(item)" class="my-1" />
            <fr-list-item
              v-else
              :id="optionId(item)"
              :title="item.label"
              :icon="item.icon"
              :detail="item.detail"
              :active="item.value === props.selected"
              :disabled="Boolean(item.disabled)"
              @click="emit('select', item.value)"
            />
          </template>
        </fr-list>
      </slot>
    </template>
  </v-menu>
</template>

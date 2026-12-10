<script setup lang="ts">
import { ref, watch } from 'vue';
import type { PropType } from 'vue';
import { VTreeview } from 'vuetify/components/VTreeview';
import type { FrTreeItem, FrTreeSize, FrTreeValue } from './types';

defineOptions({ name: 'FrTree' });

// Items nested under one another, each opening to show its children; picking one makes it the
// current item
const props = defineProps({
  items: { type: Array as PropType<FrTreeItem[]>, default: () => [] },
  /** The key of an item's label. 'title' if not given */
  itemLabel: { type: String, default: undefined },
  /** Deprecated, kept until 2.0: use itemLabel */
  itemTitle: { type: String, default: undefined },
  /** The key of an item's value, which v-model holds for the current item */
  itemValue: { type: String, default: 'id' },
  /** The key of an item's children, an array of items like it */
  itemChildren: { type: String, default: 'children' },
  /** What the tree holds, for assistive tech, such as Knowledge base */
  label: { type: String, default: undefined },
  /** 'small' for compact rows; unset, the standard height */
  size: {
    type: String as PropType<FrTreeSize>,
    default: undefined,
    validator: (value: string) => ['small'].includes(value),
  },
});

/** The current item's value, or null for none. Without v-model, the tree keeps its own */
const model = defineModel<FrTreeValue | null>();

defineSlots<Record<never, never>>();

/** Which branches are open, by value */
const opened = ref<unknown[]>([]);

/** The values of the branches above the item with this value, outermost first, or null */
function ancestorsOf(items: FrTreeItem[], value: FrTreeValue): unknown[] | null {
  for (const item of items) {
    if (item[props.itemValue] === value) {
      return [];
    }
    const children = item[props.itemChildren];
    const below = Array.isArray(children) ? ancestorsOf(children as FrTreeItem[], value) : null;
    if (below) {
      return [item[props.itemValue], ...below];
    }
  }
  return null;
}

// A current item set from outside may sit inside shut branches: open them, so it shows
watch(
  [model, () => props.items],
  ([value, items]) => {
    const ancestors = value === null || value === undefined ? null : ancestorsOf(items, value);
    const shut = ancestors?.filter((ancestor) => !opened.value.includes(ancestor)) ?? [];
    if (shut.length) {
      opened.value = [...opened.value, ...shut];
    }
  },
  { immediate: true },
);

function pick(values: unknown) {
  model.value = (values as FrTreeValue[])[0] ?? null;
}
</script>

<!--
  One VTreeview, activatable and mandatory: clicking an item makes it the current one, and
  clicking it again keeps it. The arrow opens a branch. The caller's other attributes (id,
  class...) fall through onto it
-->
<template>
  <v-treeview
    v-model:opened="opened"
    class="fr-tree"
    :items="items"
    :item-title="itemLabel ?? itemTitle ?? 'title'"
    :item-value="itemValue"
    :item-children="itemChildren"
    :activated="model === undefined || model === null ? [] : [model]"
    :density="size === 'small' ? 'compact' : undefined"
    :aria-label="label"
    activatable
    mandatory
    color="primary"
    @update:activated="pick"
  />
</template>

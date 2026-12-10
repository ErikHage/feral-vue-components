<script setup lang="ts">
import { computed, nextTick, type PropType, useAttrs, type VNode } from 'vue';
import { VChip } from 'vuetify/components/VChip';
import { isColor, vuetifyColor } from '../../utils/colors';
import type { FrChipColor, FrChipSize, FrChipVariant } from './types';
import { useFrLabels } from '../FrLabelsProvider/labels';

// The caller's attributes are bound before the look, so the look wins over them
defineOptions({ name: 'FrChip', inheritAttrs: false });

const labels = useFrLabels();

const props = defineProps({
  /** The chip's text; use the default slot for richer content */
  label: { type: [String, Number], default: undefined },
  /** A tone (primary, success, info, warning, danger, neutral) or a hue (red ... grey); none is neutral */
  color: {
    type: String as PropType<FrChipColor>,
    default: undefined,
    validator: (value: string) => isColor(value),
  },
  variant: {
    type: String as PropType<FrChipVariant>,
    default: 'tonal',
    validator: (value: string) => ['tonal', 'filled', 'text'].includes(value),
  },
  /**
   * `tag` is smaller than x-small, for a label such as an HTTP method beside a name that stays
   * the thing read
   */
  size: {
    type: String as PropType<FrChipSize>,
    default: undefined,
    validator: (value: string) => ['tag', 'x-small', 'small', 'large'].includes(value),
  },
  /** Square corners rather than a pill */
  square: { type: Boolean, default: false },
  /** An mdi icon before the text */
  icon: { type: String, default: undefined },
  /** Makes the chip a link */
  href: { type: String, default: undefined },
  target: { type: String, default: undefined },
  /**
   * Gives the chip a close button; clicking it emits remove, and the chip stays until the host
   * drops it, such as once a confirmation is accepted
   */
  removable: { type: Boolean, default: false },
  /** Greyed and not clickable, such as a quick choice while its form is closed */
  disabled: { type: Boolean, default: false },
});

const emit = defineEmits<{
  /** The close button of a removable chip was clicked */
  remove: [event: MouseEvent];
}>();

defineSlots<{
  /** The chip's content, in place of the `label` prop */
  default?: () => VNode[];
}>();

const attrs = useAttrs();

const VARIANTS = { tonal: 'tonal', filled: 'flat', text: 'text' } as const;

// A clickable chip that is not a link is a span underneath, so it is announced as a button
const role = computed(() => (attrs.onClick && !props.href ? 'button' : undefined));

/**
 * A removed chip disappears along with the focus it held, so focus moves on to the chip after
 * it, or else the one before
 */
function remove(event: MouseEvent) {
  // A mounted chip always has a parent, even alone
  const chip = (event.target as HTMLElement).closest('.v-chip')!;
  const chips = [...chip.parentElement!.children].filter((element) =>
    element.classList.contains('v-chip'),
  );
  const index = chips.indexOf(chip);
  const neighbour = (chips[index + 1] ?? chips[index - 1]) as HTMLElement | undefined;
  emit('remove', event);
  if (neighbour) {
    void nextTick(() =>
      ((neighbour.querySelector('.v-chip__close') as HTMLElement | null) ?? neighbour).focus(),
    );
  }
}
</script>

<!--
  One VChip. The caller's other attributes (id, @click...) are bound onto it first. Its
  model-value is held true, so its close button never hides it: the host drops a removed chip.
  The empty listener matters: without one, Vuetify treats the model as its own and hides the chip
-->
<template>
  <v-chip
    v-bind="$attrs"
    class="fr-chip"
    :class="{ 'fr-chip--tag': props.size === 'tag' }"
    :color="vuetifyColor(props.color)"
    :variant="VARIANTS[props.variant]"
    :size="props.size === 'tag' ? 'x-small' : (props.size ?? 'default')"
    :label="props.square"
    :prepend-icon="props.icon"
    :href="props.href"
    :target="props.target"
    :rel="props.href && props.target === '_blank' ? 'noopener noreferrer' : undefined"
    :closable="props.removable"
    :close-label="props.label == null ? undefined : labels.chip.remove(String(props.label))"
    :disabled="props.disabled"
    :role="role"
    :model-value="true"
    @update:model-value="() => {}"
    @click:close="remove"
  >
    <slot>{{ props.label }}</slot>
  </v-chip>
</template>

<style src="../../styles/hues.css"></style>
<style>
/* A chip keeps its width beside long text in a row, rather than squashing its label */
.fr-chip {
  flex-shrink: 0;
}

.fr-chip.fr-chip--tag {
  height: 16px;
  padding: 0 5px;
  font-size: 0.625rem;
}
</style>

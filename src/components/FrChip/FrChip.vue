<script setup lang="ts">
import { computed, nextTick, type PropType, useAttrs, type VNode } from 'vue';
import { VChip } from 'vuetify/components/VChip';
import { isColor, vuetifyColor } from '../../utils/colors';
import type { FrChipColor, FrChipSize, FrChipVariant } from './types';

// The caller's attributes are bound before the look, so the look wins over them
defineOptions({ name: 'FrChip', inheritAttrs: false });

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
    :close-label="props.label == null ? undefined : `Remove ${props.label}`"
    :disabled="props.disabled"
    :role="role"
    :model-value="true"
    @update:model-value="() => {}"
    @click:close="remove"
  >
    <slot>{{ props.label }}</slot>
  </v-chip>
</template>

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

/*
  A hue as text, on a tonal or text chip, is blended with the theme's text colour: the raw
  material colours (amber, cyan, grey...) are too pale to read on a light page, and some (indigo,
  purple) too dark on a dark one. Darker in a light theme, lighter in a dark one, so each stays its
  hue but reads; a tonal chip's tint follows it. A filled chip keeps Vuetify's own pairing. The
  hues are Vuetify's, which its text-<hue> classes set. Unlayered, so it beats those classes, which
  are in Vuetify's utilities layer
*/
.fr-chip.text-red {
  --fr-hue: #f44336;
}

.fr-chip.text-orange {
  --fr-hue: #ff9800;
}

.fr-chip.text-amber {
  --fr-hue: #ffc107;
}

.fr-chip.text-green {
  --fr-hue: #4caf50;
}

.fr-chip.text-teal {
  --fr-hue: #009688;
}

.fr-chip.text-cyan {
  --fr-hue: #00bcd4;
}

.fr-chip.text-blue {
  --fr-hue: #2196f3;
}

.fr-chip.text-indigo {
  --fr-hue: #3f51b5;
}

.fr-chip.text-purple {
  --fr-hue: #9c27b0;
}

.fr-chip.text-deep-purple {
  --fr-hue: #673ab7;
}

.fr-chip.text-pink {
  --fr-hue: #e91e63;
}

.fr-chip.text-grey {
  --fr-hue: #9e9e9e;
}

.fr-chip.text-blue-grey {
  --fr-hue: #607d8b;
}

.fr-chip:is(
    .text-red,
    .text-orange,
    .text-amber,
    .text-green,
    .text-teal,
    .text-cyan,
    .text-blue,
    .text-indigo,
    .text-purple,
    .text-deep-purple,
    .text-pink,
    .text-grey,
    .text-blue-grey
  ):not(.v-chip--variant-flat, .v-chip--variant-elevated) {
  color: color-mix(in srgb, var(--fr-hue) 45%, rgb(var(--v-theme-on-surface)));
}
</style>

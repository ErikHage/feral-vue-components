<script setup lang="ts">
import { computed, onMounted, onUpdated, type PropType, ref, type VNode } from 'vue';
import { VTooltip } from 'vuetify/components/VTooltip';
import type { FrTooltipLocation } from '../../utils/tooltip-directive';

defineOptions({ name: 'FrTooltip' });

// Shows text while what it wraps is hovered or holds focus
const props = defineProps({
  text: { type: String, default: undefined },
  /** Which side of what it wraps the tooltip shows on */
  location: {
    type: String as PropType<FrTooltipLocation>,
    default: 'top',
    validator: (value: string) => ['top', 'bottom', 'left', 'right'].includes(value),
  },
  disabled: { type: Boolean, default: false },
});

const slots = defineSlots<{
  /** What the tooltip describes: shown on the page, the tooltip opening over it */
  default?: () => VNode[];
  /** The tooltip's content, in place of the text prop, such as text with a key in it */
  content?: () => VNode[];
}>();

const FOCUSABLE = 'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])';

/** Nothing to show, so the tooltip stays shut and describes nothing */
const shut = computed(() => props.disabled || (!props.text && !slots.content));

const target = ref<HTMLElement | null>(null);
// The element given the tooltip's description, to take it back from when the tooltip shuts
let described: Element | null = null;

type ActivatorProps = Record<string, unknown> & {
  ref?: (element: unknown) => void;
  onFocus?: unknown;
  onBlur?: unknown;
};

// Vuetify opens the tooltip on focus of the wrapper, which never takes focus itself, so it
// listens for focus arriving anywhere inside it instead. Vuetify's ref on the wrapper is kept,
// beside one of its own
function onFocusWithin({ ref: activatorRef, onFocus, onBlur, ...rest }: ActivatorProps) {
  const bothRefs = (element: unknown) => {
    activatorRef?.(element);
    target.value = element as HTMLElement | null;
  };
  return {
    ...rest,
    ref: bothRefs,
    onFocusin: onFocus as (event: FocusEvent) => void,
    onFocusout: onBlur as (event: FocusEvent) => void,
  };
}

// The tooltip describes the wrapper, but it is what inside gets focus that is read out, so that
// is described too, unless it is described already
function describeFocusable() {
  const describedBy = target.value?.getAttribute('aria-describedby');
  const focusable = target.value?.querySelector(FOCUSABLE) ?? null;
  if (described && (shut.value || described !== focusable)) {
    described.removeAttribute('aria-describedby');
    described = null;
  }
  if (!shut.value && describedBy && focusable && !focusable.hasAttribute('aria-describedby')) {
    focusable.setAttribute('aria-describedby', describedBy);
    described = focusable;
  }
}

onMounted(describeFocusable);
onUpdated(describeFocusable);
</script>

<!--
  One VTooltip. Given a default slot, what it holds is wrapped in an inline-flex span the tooltip
  opens over; with none, there is no wrapper, so the caller can open it from code through
  v-model and target. The caller's other attributes (model-value, target, open-delay...) fall
  through onto VTooltip. The content slot is passed on only when given: VTooltip shows its text
  only when its default slot gives nothing
-->
<template>
  <v-tooltip class="fr-tooltip" :text="props.text" :location="props.location" :disabled="shut">
    <template v-if="slots.default" #activator="{ props: activatorProps }">
      <span v-bind="onFocusWithin(activatorProps)" class="fr-tooltip__target d-inline-flex">
        <slot />
      </span>
    </template>
    <template v-if="slots.content" #default>
      <slot name="content" />
    </template>
  </v-tooltip>
</template>

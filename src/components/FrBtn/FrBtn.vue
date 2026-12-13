<script setup lang="ts">
import {
  computed,
  type FunctionalComponent,
  h,
  inject,
  onMounted,
  type PropType,
  useAttrs,
  useSlots,
  type VNode,
  warn,
} from 'vue';
import { VBtn } from 'vuetify/components/VBtn';
import { vuetifyColor } from '../../utils/colors';
import { FrBadge } from '../FrBadge';
import { FR_BTN_CONTEXT } from './context';
import type { FrBtnColor, FrBtnSize, FrBtnVariant } from './types';

type VBtnTo = InstanceType<typeof VBtn>['$props']['to'];

// The caller's attributes are bound before the look, so the look wins over them. They land on
// the button itself, not on the badge or the field-height box around it
defineOptions({ name: 'FrBtn', inheritAttrs: false });

const props = defineProps({
  /** The button's text; use the default slot for richer content */
  label: { type: String, default: undefined },
  color: {
    type: String as PropType<FrBtnColor>,
    default: 'primary',
    validator: (value: string) =>
      ['primary', 'neutral', 'success', 'info', 'warning', 'danger', 'contrast'].includes(value),
  },
  /**
   * filled (the default), tonal or text. Unset, a button in an FrCard's or FrDialog's actions is
   * a text button
   */
  variant: {
    type: String as PropType<FrBtnVariant>,
    default: undefined,
    validator: (value: string) => ['filled', 'tonal', 'text'].includes(value),
  },
  /** A filled button without its shadow */
  flat: { type: Boolean, default: false },
  size: {
    type: String as PropType<FrBtnSize>,
    default: undefined,
    validator: (value: string) => ['x-small', 'small', 'large'].includes(value),
  },
  /** An mdi icon beside the text; alone, without text, it makes an icon button */
  icon: { type: String, default: undefined },
  /** Which side of the text the icon sits on */
  iconPosition: {
    type: String as PropType<'start' | 'end'>,
    default: 'start',
    validator: (value: string) => ['start', 'end'].includes(value),
  },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  /** Fills the width of what holds it */
  fullWidth: { type: Boolean, default: false },
  /** As tall as the input of a labelled field beside it, such as a search button beside its fields */
  fieldHeight: { type: Boolean, default: false },
  /**
   * start lines the content up at the start and lets long text end in an ellipsis, such as a row
   * in a list of choices
   */
  align: {
    type: String as PropType<'center' | 'start'>,
    default: 'center',
    validator: (value: string) => ['center', 'start'].includes(value),
  },
  /**
   * Lets long text wrap onto more lines, the button growing taller, rather than run past the
   * button or, with align start, end in an ellipsis; such as a name in a narrow table cell
   */
  wrap: { type: Boolean, default: false },
  /** A count, or true for a dot, on the button's corner; 0, null or '' show none */
  badge: { type: [Boolean, Number, String], default: undefined },
  /** Counts above this show as max+, such as 99+ */
  badgeMax: { type: Number, default: undefined },
  /** The badge's colour: a tone or a hue */
  badgeColor: { type: String, default: 'danger' },
  /** What the badge counts, for assistive technology, such as 3 unread */
  badgeLabel: { type: String, default: undefined },
  href: { type: String, default: undefined },
  target: { type: String, default: undefined },
  /** A route to go to, as RouterLink's `to` */
  to: { type: [String, Object] as PropType<VBtnTo>, default: undefined },
  /**
   * The button's type, such as submit. Bound only when set: VBtn already renders type="button",
   * and an empty one would turn every button in a form into a submit button
   */
  type: {
    type: String as PropType<'button' | 'submit' | 'reset'>,
    default: undefined,
  },
});

const slots = defineSlots<{
  /** The button's content, in place of the `label` prop */
  default?: () => VNode[];
  /** The icon of an icon button, in place of the `icon` prop */
  icon?: () => VNode[];
}>();

const context = inject(FR_BTN_CONTEXT, {});
const attrs = useAttrs();
const defaultSlots = useSlots();

const iconOnly = computed(
  () => !props.label && !defaultSlots.default && Boolean(props.icon || defaultSlots.icon),
);

const vuetifyVariant = computed(() => {
  const variant = props.variant ?? context.variant ?? 'filled';
  if (variant === 'filled') {
    return props.flat || context.flat ? 'flat' : 'elevated';
  }
  return variant;
});

const buttonAttrs = computed(() => (props.type ? { ...attrs, type: props.type } : attrs));

const hasBadge = computed(() => props.badge !== undefined && props.badge !== false);
const badgeProps = computed(() => ({
  ...(props.badge === true
    ? { dot: true }
    : { content: props.badge as number | string, max: props.badgeMax }),
  color: props.badgeColor,
  label: props.badgeLabel,
  // A full-width button keeps filling its row, and a field-height one its height
  class: [
    'fr-btn-badge',
    { 'fr-btn-badge--block': props.fullWidth, 'fr-btn-badge--stretch': props.fieldHeight },
  ],
}));

// Renders the one node in its slot as it is, so the button stays the root: an array would make
// a fragment, and the caller's ref and tests would no longer reach the button
const Bare: FunctionalComponent = (_, { slots: inner }) => inner.default!()[0];

// Sits under a blank line as tall as a field's label, then fills the rest of the row, so the
// button is exactly as tall as the input beside it. The line matches FrFieldGroup's default label
const FieldSlot: FunctionalComponent = (_, { slots: inner }) =>
  h('div', { class: 'fr-btn-field' }, [
    h(
      'span',
      {
        class: 'd-flex text-body-medium font-weight-semibold mb-2',
        'aria-hidden': 'true',
      },
      ' ',
    ),
    inner.default?.(),
  ]);

// An icon button has no text to be named by, so it needs an aria-label: say so while developing,
// rather than ship one that screen readers announce only as "button". Vue drops warn from
// production builds
onMounted(() => {
  if (iconOnly.value && !attrs['aria-label'] && !attrs['aria-labelledby']) {
    warn(
      `FrBtn with icon ${props.icon ?? '(slot)'} has no label or aria-label, so assistive technology cannot name it.`,
    );
  }
});
</script>

<!--
  One VBtn, rounded lg (square in an FrButtonGroup, whose own corners round its ends), maybe
  inside an FrBadge (which wraps the whole button, so the badge sits on its corner) and a
  field-height box. The caller's attributes (id, aria-label, @click...) go on
  the VBtn first. VBtn draws its icon prop only without a default slot, so the slot is passed on
  only when there is content
-->
<template>
  <component :is="props.fieldHeight ? FieldSlot : Bare">
    <component :is="hasBadge ? FrBadge : Bare" v-bind="hasBadge ? badgeProps : {}">
      <v-btn
        v-bind="buttonAttrs"
        class="fr-btn"
        :class="{
          'fr-btn--start': props.align === 'start',
          'fr-btn--field-height': props.fieldHeight,
          'fr-btn--wrap': props.wrap && !iconOnly,
        }"
        :color="vuetifyColor(props.color)"
        :variant="vuetifyVariant"
        :size="props.size ?? 'default'"
        :rounded="context.square ? 0 : 'lg'"
        :icon="iconOnly ? (props.icon ?? true) : false"
        :density="iconOnly ? 'comfortable' : 'default'"
        :prepend-icon="!iconOnly && props.iconPosition === 'start' ? props.icon : undefined"
        :append-icon="!iconOnly && props.iconPosition === 'end' ? props.icon : undefined"
        :loading="props.loading"
        :disabled="props.disabled"
        :block="props.fullWidth"
        :href="props.href"
        :target="props.target"
        :to="props.to"
      >
        <template v-if="!iconOnly" #default>
          <!-- Text straight in VBtn's flex content can't end in an ellipsis: a span can -->
          <span
            v-if="props.align === 'start'"
            class="fr-btn__label"
            :class="{ 'text-truncate': !props.wrap }"
          >
            <slot>{{ props.label }}</slot>
          </span>
          <slot v-else>{{ props.label }}</slot>
        </template>
        <template v-else-if="slots.icon" #default>
          <slot name="icon" />
        </template>
      </v-btn>
    </component>
  </component>
</template>

<style src="../../styles/patterns.css"></style>
<style>
/*
  Centred on the button's corner, whatever its width. VBadge pins its own corner just inside the
  button's, so it covers the button and wide counts drift to the side. translate, not transform,
  leaves Vuetify's pop-in animation working
*/
.fr-btn-badge > .v-badge__wrapper > .v-badge__badge {
  top: 0;
  right: 0;
  bottom: auto !important;
  left: auto !important;
  translate: 50% -50%;
}

.fr-btn-badge--block {
  display: block;
}

.fr-btn-field > .fr-btn-badge--stretch {
  display: flex;
  flex: 1 1 auto;
}

.fr-btn-badge--stretch > .v-badge__wrapper {
  flex: 1 1 auto;
}

.fr-btn-badge--stretch .v-btn.fr-btn--field-height {
  height: 100%;
}

.fr-btn--start {
  justify-content: flex-start;
}

.fr-btn--start .v-btn__content {
  flex: 1 1 auto;
  min-width: 0;
  justify-content: flex-start;
}

/*
  Wrapping: the button grows from its usual height, with 6px above and below the lines. A word
  breaks only when it can't fit on a line by itself (break-word, not anywhere, which would let a
  table column shrink below its longest word). In Vuetify's components layer, so a caller's
  utility classes still win. .fr-btn makes each rule more specific than VBtn's own height
  (.v-btn.v-btn--density-default), which an app may load after these
*/
@layer vuetify-components {
  .v-btn.fr-btn.fr-btn--wrap {
    height: auto;
    min-height: var(--v-btn-height);
    padding-block: 6px;
  }

  .v-btn.fr-btn.fr-btn--wrap .v-btn__content {
    flex: 0 1 auto;
    min-width: 0;
    white-space: normal;
    overflow-wrap: break-word;
    text-align: center;
  }

  .v-btn.fr-btn.fr-btn--wrap.fr-btn--start .v-btn__content {
    flex: 1 1 auto;
    text-align: start;
  }
}
</style>

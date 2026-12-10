<script setup lang="ts">
import type { PropType, VNode } from 'vue';
import { VListItem } from 'vuetify/components/VList';
import type { FrListItemPadding, FrListItemScope } from './types';

// The caller's attributes (@click, value, an id...) are bound before the look, so the look wins
defineOptions({ name: 'FrListItem', inheritAttrs: false });

type RouteTo = InstanceType<typeof VListItem>['$props']['to'];

const PADDINGS: Record<FrListItemPadding, string> = {
  none: 'pa-0',
  'x-small': 'pa-3',
  small: 'pa-3',
  medium: 'pa-4',
  large: 'pa-6',
};

// One row of an FrList. Given @click, it looks clickable and emits click
const props = defineProps({
  title: { type: String, default: undefined },
  subtitle: { type: String, default: undefined },
  /** An mdi icon at the start, unless the prepend slot is given */
  icon: { type: String, default: undefined },
  /** Text at the end, such as a count, unless the append slot is given */
  detail: { type: [String, Number], default: undefined },
  /** The current row, such as the page shown; announced as current */
  active: { type: Boolean, default: false },
  /** Makes the row a link to another site */
  href: { type: String, default: undefined },
  /** Where `href` opens; `_blank` opens a new tab, safely */
  target: { type: String, default: undefined },
  /** Makes the row a link to a route of the app */
  to: { type: [String, Object] as PropType<RouteTo>, default: undefined },
  disabled: { type: Boolean, default: false },
  /**
   * Tinted, with a primary edge at the start, such as an unread notification. Given false, the
   * row keeps the edge's space, so it lines up with highlighted rows around it
   */
  highlighted: { type: Boolean, default: undefined },
  /** Recedes behind the rows around it, such as something already dealt with */
  dimmed: { type: Boolean, default: false },
  /** The space between its edge and its content; unset is the list's usual row padding */
  padding: {
    type: String as PropType<FrListItemPadding>,
    default: undefined,
    validator: (value: string) => ['none', 'x-small', 'small', 'medium', 'large'].includes(value),
  },
});

const slots = defineSlots<{
  /** Before the title, in place of `icon`: an FrAvatar, a dot */
  prepend?: (scope: FrListItemScope) => VNode[];
  /** The title, in place of `title` */
  title?: (scope: { title?: string | number | boolean }) => VNode[];
  /** The subtitle, in place of `subtitle` */
  subtitle?: (scope: { subtitle?: string | number | boolean }) => VNode[];
  /** Under the title and subtitle */
  default?: (scope: FrListItemScope) => VNode[];
  /** After the title, in place of `detail`: FrBtns, a count */
  append?: (scope: FrListItemScope) => VNode[];
}>();
</script>

<!--
  Each slot is passed on only when given: VListItem draws a title, subtitle, prepend or append
  area for any slot it is handed, and an empty title or subtitle slot would blank their props.
  The caller's @click stays in $attrs, as VListItem looks clickable only when it sees one
-->
<template>
  <v-list-item
    v-bind="$attrs"
    class="fr-list-item"
    :class="[
      props.padding && PADDINGS[props.padding],
      {
        'fr-list-item--edged': props.highlighted !== undefined,
        'fr-list-item--highlighted': props.highlighted,
        'fr-list-item--dimmed': props.dimmed,
      },
    ]"
    density="compact"
    :title="props.title"
    :subtitle="props.subtitle"
    :prepend-icon="slots.prepend ? undefined : props.icon"
    :active="props.active"
    :aria-current="props.active ? 'true' : undefined"
    :disabled="props.disabled"
    :href="props.href"
    :target="props.target"
    :rel="props.target === '_blank' ? 'noopener noreferrer' : undefined"
    :to="props.to"
  >
    <template v-if="slots.prepend" #prepend="scope">
      <slot name="prepend" v-bind="scope" />
    </template>
    <template v-if="slots.title" #title="scope">
      <slot name="title" v-bind="scope" />
    </template>
    <template v-if="slots.subtitle" #subtitle="scope">
      <slot name="subtitle" v-bind="scope" />
    </template>
    <template v-if="slots.default" #default="scope">
      <slot v-bind="scope" />
    </template>
    <template v-if="slots.append || props.detail != null" #append="scope">
      <slot name="append" v-bind="scope">
        <span class="fr-list-item__detail text-body-small text-medium-emphasis">
          {{ props.detail }}
        </span>
      </slot>
    </template>
  </v-list-item>
</template>

<style src="../../styles/tokens.css"></style>
<style>
.fr-list-item--edged {
  border-inline-start: 3px solid transparent;
}

/* Vuetify spaces a prepended avatar, icon or badge from the text, but runs anything else into it */
.fr-list-item
  > .v-list-item__prepend
  > :not(.v-avatar, .v-icon, .v-badge, .v-tooltip, .v-list-item-action, .v-list-item__spacer)
  ~ .v-list-item__spacer {
  width: 12px;
}

/* Vuetify sets a subtitle a line no taller than its text and clips it, cutting off the tails of letters such as g */
.fr-list-item .v-list-item-subtitle {
  line-height: 1.25rem;
}

.fr-list-item--dimmed {
  opacity: var(--fr-dimmed-opacity);
}

.fr-list-item--highlighted {
  background-color: rgba(var(--v-theme-primary), var(--fr-tint-primary));
  border-inline-start-color: rgb(var(--v-theme-primary));
}
</style>

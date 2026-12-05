<script setup lang="ts">
import { computed, type PropType, type VNode } from 'vue';
import { VAvatar } from 'vuetify/components/VAvatar';
import { VIcon } from 'vuetify/components/VIcon';
import { VImg } from 'vuetify/components/VImg';
import { isColor, vuetifyColor } from '../../utils/colors';
import type { FrAvatarColor, FrAvatarSize } from './types';

// The caller's attributes are bound before the look, so square wins over a caller's rounded
defineOptions({ name: 'FrAvatar', inheritAttrs: false });

// A circle (or rounded square) holding a picture, an icon, short text such as initials, or custom
// content. On a colour, its content takes the matching contrasting colour
const props = defineProps({
  /** A picture filling the circle, such as a logo; alt describes it */
  image: { type: String, default: undefined },
  /** Empty by default, so a decorative picture beside a name is not read out */
  alt: { type: String, default: '' },
  /** An mdi icon */
  icon: { type: String, default: undefined },
  iconSize: { type: [String, Number], default: undefined },
  /** Short text, such as initials */
  text: { type: [String, Number], default: undefined },
  /** A tone, a hue, or a colour the app registered; neutral is a soft grey. None is see-through */
  color: {
    type: String as PropType<FrAvatarColor>,
    default: undefined,
    validator: (value: string) => isColor(value),
  },
  /** In pixels, or x-small, small, large or x-large */
  size: { type: [String, Number] as PropType<FrAvatarSize>, default: undefined },
  /** Rounded corners rather than a circle */
  square: { type: Boolean, default: false },
});

defineSlots<{
  /** What the avatar shows, in place of its image, icon or text */
  default?: () => VNode[];
}>();

/** Neutral is a soft grey fill here, where the other components leave it uncoloured */
const avatarColor = computed(() =>
  props.color === 'neutral' ? 'surface-variant' : vuetifyColor(props.color),
);
</script>

<template>
  <v-avatar
    v-bind="$attrs"
    class="fr-avatar"
    :size="props.size"
    :color="avatarColor"
    :rounded="props.square ? 'lg' : undefined"
  >
    <slot>
      <v-img v-if="props.image" :src="props.image" :alt="props.alt" cover />
      <v-icon v-else-if="props.icon" :icon="props.icon" :size="props.iconSize" />
      <template v-else>{{ props.text }}</template>
    </slot>
  </v-avatar>
</template>

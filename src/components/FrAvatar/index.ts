import FrAvatarComponent from './FrAvatar.vue';

export type { FrAvatarColor, FrAvatarSize } from './types';

/**
 * A circle, or with `square` a rounded square, holding a picture (`image`, described by `alt`), an
 * icon, short `text` such as initials, or the default slot. `color` takes a tone or a hue (neutral
 * is a soft grey), and its content takes the matching contrasting colour. `size` is pixels or a
 * named size. For a badge, wrap it in an FrBadge
 */
export const FrAvatar = FrAvatarComponent;

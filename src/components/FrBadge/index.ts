import FrBadgeComponent from './FrBadge.vue';

export type { FrBadgeColor } from './types';

/**
 * A count or dot on the corner of what it wraps (its default slot), or inline when it wraps
 * nothing. `content` of 0, null or '' hides it unless it is a `dot`; counts above `max` show as
 * `99+`. `color` is danger by default; `pulse` draws the eye, unless the viewer prefers reduced
 * motion; `label` says what it counts for assistive tech, such as "3 unread"
 */
export const FrBadge = FrBadgeComponent;

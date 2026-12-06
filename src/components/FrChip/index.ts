import FrChipComponent from './FrChip.vue';

export type { FrChipColor, FrChipSize, FrChipVariant } from './types';

/**
 * A chip with its own props: `label` (or the default slot), `color` (a tone or a hue), `variant`
 * (tonal, filled or text), `size` (tag, x-small, small or large), `square`, `icon`, `href` and
 * `target`, `removable`, which adds a close button that emits `remove`, and `disabled`
 */
export const FrChip = FrChipComponent;

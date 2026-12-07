import FrStepsComponent from './FrSteps.vue';
import type { FrStepsProps } from './types';

export type { FrStepsOrientation, FrStepsProps } from './types';

/**
 * The steps of a process in order, such as a wizard's, each marked done (a green tick), current
 * (primary) or still to come (grey, numbered), with a connector between them. `v-model` holds the
 * current step's value, and picking a step emits its value, unless `readonly`. Steps are plain
 * values, or objects read through `option-label`, `option-value`, `option-description` and
 * `option-disabled`, each a key or a function. `orientation="vertical"` stacks them in a column;
 * in a row, the connectors shrink and the labels wrap to fit. `id-prefix` gives each step an id
 */
export const FrSteps = FrStepsComponent as unknown as new <Step = unknown>(
  props: FrStepsProps<Step>,
) => {
  $props: FrStepsProps<Step>;
};

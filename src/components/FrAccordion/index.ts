import FrAccordionComponent from './FrAccordion.vue';

export type { FrAccordionDensity, FrAccordionSize } from './types';

/**
 * FrAccordionPanels that each open to show their content, in FrCard's look. Opening one closes
 * the others, unless `multiple`. v-model holds the open panel's value (an array with
 * `multiple`); without it the accordion keeps its own. `size="small"` suits long lists
 */
export const FrAccordion = FrAccordionComponent;

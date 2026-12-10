import { FrLabelsProviderComponent } from './FrLabelsProvider';

export { frDefaultLabels, useFrLabels, type FrLabels, type FrLabelsOverride } from './labels';

/**
 * Gives the components in its slot their built-in text, such as Loading, the table's pager
 * buttons or FrSteps' "completed", for another language. `labels` holds the ones to change, in
 * groups such as `{ table: { next: 'Weiter' } }`; text that takes a value is a function. Each
 * label not given keeps the outer provider's, or the English one. Put one round the app to change
 * them everywhere
 */
export const FrLabelsProvider = FrLabelsProviderComponent;

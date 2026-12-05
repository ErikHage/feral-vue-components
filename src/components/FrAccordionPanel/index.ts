import FrAccordionPanelComponent from './FrAccordionPanel.vue';

export type { FrAccordionPanelSlots, FrAccordionPanelTitleScope } from './types';

/**
 * One panel of an FrAccordion: a title row that opens and closes it, over its content. Its props
 * are `title`, `text`, `value`, `disabled` and `id` (its title row gets `<id>-header`); the
 * `title` slot gets `{ expanded }`, and the body is the default slot
 */
export const FrAccordionPanel = FrAccordionPanelComponent;

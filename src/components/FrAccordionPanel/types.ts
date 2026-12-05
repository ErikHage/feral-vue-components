import type { VNode } from 'vue';

/** What an FrAccordionPanel's title slot receives */
export interface FrAccordionPanelTitleScope {
  /** Whether the panel is open */
  expanded: boolean;
}

export interface FrAccordionPanelSlots {
  /** The title's content. Falls back to the `title` prop */
  title?: (scope: FrAccordionPanelTitleScope) => VNode[];
  /** The panel's body. Falls back to the `text` prop */
  default?: () => VNode[];
}

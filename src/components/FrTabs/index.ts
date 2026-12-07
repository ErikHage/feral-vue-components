import FrTabsComponent from './FrTabs.vue';
import type { FrTabsProps, FrTabsSlots } from './types';

export type { FrTabsProps, FrTabsSize, FrTabsSlotScope, FrTabsSlots } from './types';

/**
 * A row of folder tabs to pick one of, the selected one in the surface colour, joined to a panel
 * holding the default slot, which is given the selected value as `tab`. Options are plain values,
 * or objects read through `option-label`, `option-value`, `option-disabled` and
 * `option-closable`, each a key or a function; a closable tab emits `close` with its value. `label`
 * names the tabs, `id-prefix` gives each tab an id, `size="small"` makes them smaller and `fill`
 * makes it as tall as what holds it. `align-tabs`, `grow`, `fixed-tabs`, `show-arrows` and
 * `center-active` go on to VTabs
 */
export const FrTabs = FrTabsComponent as unknown as new <Option = unknown>(
  props: FrTabsProps<Option>,
) => {
  $props: FrTabsProps<Option>;
  $slots: FrTabsSlots<Option>;
};

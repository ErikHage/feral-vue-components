import type { VNode } from 'vue';
import type { VTabs } from 'vuetify/components/VTabs';
import type { FrOptionReader, FrOptionSlotScope } from '../../utils/field-options';

/** How big FrTabs' tabs are: unset, 48px tall */
export type FrTabsSize = 'small';

type VTabsProps = InstanceType<typeof VTabs>['$props'];

/** The VTabs props FrTabs passes on: where the tabs sit in their row, and how they scroll */
type FrTabsLayoutProps = Pick<
  VTabsProps,
  'alignTabs' | 'grow' | 'fixedTabs' | 'showArrows' | 'centerActive'
>;

/** FrTabs' props, with the option readers typed by the options given */
export interface FrTabsProps<Option> extends FrTabsLayoutProps {
  modelValue?: unknown;
  'onUpdate:modelValue'?: (value: unknown) => void;
  onClose?: (value: unknown) => void;
  options: readonly Option[];
  optionLabel?: FrOptionReader<Option, string | number>;
  optionValue?: FrOptionReader<Option, unknown>;
  optionDisabled?: FrOptionReader<Option, boolean | undefined>;
  optionClosable?: FrOptionReader<Option, boolean | undefined>;
  closeLabel?: string;
  label?: string;
  idPrefix?: string;
  size?: FrTabsSize;
  fill?: boolean;
}

/** What FrTabs' default slot is given */
export interface FrTabsSlotScope {
  /** The selected tab's value */
  tab: unknown;
}

export interface FrTabsSlots<Option> {
  /** A tab's content, in place of its label */
  option?: (scope: FrOptionSlotScope<Option>) => VNode[];
  /** On the panel under the tabs: the selected tab's content, given its value as `tab` */
  default?: (scope: FrTabsSlotScope) => VNode[];
}

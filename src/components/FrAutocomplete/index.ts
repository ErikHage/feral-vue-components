import type { VNode } from 'vue';
import FrAutocompleteComponent from './FrAutocomplete.vue';
import type { FrOptionFieldProps, FrOptionSlotScope } from '../../utils/field-options';

export interface FrAutocompleteSlots<Option> {
  /** An option's row in the menu: the content goes where its label would */
  option?: (scope: FrOptionSlotScope<Option>) => VNode[];
}

/** FrAutocomplete's props, with the option readers and filter typed by the options given */
export interface FrAutocompleteProps<Option> extends FrOptionFieldProps<Option> {
  optionGroup?: string;
  filter?: (text: string, option: Option) => boolean;
  allowCustom?: boolean;
  hasMore?: boolean;
  onSearch?: (text: string) => void;
  onLoadMore?: () => void;
}

/**
 * A field that narrows its `options` as the viewer types, in the feral look, with its `label`,
 * `description` and `required` mark above it. It reads options as FrSelect does, and adds
 * `option-group` for headed sections, `filter` for its own matching, `allow-custom` for typed
 * text, and `has-more` with `load-more` and `search` for options fetched as the viewer goes. The
 * `option` slot gets the caller's own option. Other attributes go on to the input, and class and
 * style on the labelled group; the menu is `<id>-menu`
 */
export const FrAutocomplete = FrAutocompleteComponent as unknown as new <Option = unknown>(
  props: FrAutocompleteProps<Option>,
) => {
  $props: FrAutocompleteProps<Option>;
  $slots: FrAutocompleteSlots<Option>;
  /** Moves focus into the field */
  focus: () => void;
};

import { computed, type ComputedRef, inject, type InjectionKey } from 'vue';

/** Where a field's label goes: above the field, or inside it, floating to its top edge */
export type FrLabelPosition = 'above' | 'inside';

/** Settings the fields take when their own prop is not given */
export interface FrFieldDefaults {
  /** Where the label goes on a field with a box (FrTextField, FrSelect...). Unset, above */
  labelPosition?: FrLabelPosition;
}

/** Provided by the FeralComponents plugin and by FrFieldDefaultsProvider */
export const FR_FIELD_DEFAULTS: InjectionKey<ComputedRef<FrFieldDefaults>> =
  Symbol('FrFieldDefaults');

/** The field defaults from the nearest FrFieldDefaultsProvider or the plugin, or none */
export function useFieldDefaults(): ComputedRef<FrFieldDefaults> {
  return inject(
    FR_FIELD_DEFAULTS,
    computed(() => ({})),
    false,
  );
}

/** A provider's defaults over the outer ones: what it leaves unset keeps the outer value */
export function mergeFieldDefaults(
  outer: FrFieldDefaults,
  inner: FrFieldDefaults,
): FrFieldDefaults {
  return {
    labelPosition: inner.labelPosition ?? outer.labelPosition,
  };
}

import { FrFieldDefaultsProviderComponent } from './FrFieldDefaultsProvider';

export { type FrFieldDefaults, type FrLabelPosition } from '../../utils/field-defaults';

/**
 * Gives the fields in its slot their defaults. `label-position="inside"` puts the label inside
 * FrTextField, FrTextarea, FrSelect, FrAutocomplete, FrColorField, FrFileField, FrDateField and
 * FrDateRangeField, floating to the top edge once the field holds a value; a field's own
 * label-position wins. FrSlider, FrSegmentedControl, FrFileDropZone and FrFieldGroup keep their
 * label above. For the whole app, give the FeralComponents plugin `{ labelPosition: 'inside' }`
 * instead
 */
export const FrFieldDefaultsProvider = FrFieldDefaultsProviderComponent;

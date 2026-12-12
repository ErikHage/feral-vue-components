import { computed, type PropType, type Ref, useAttrs, useId } from 'vue';
import type { ValidationRule } from 'vuetify';
import type { FrFieldGroupIconColor } from '../components/FrFieldGroup/types';
import { cssLength } from './css-length';
import { type FrLabelPosition, useFieldDefaults } from './field-defaults';

/** A Vuetify validation rule: a function of the value giving true, or the message to show */
export type FrFieldRule = ValidationRule;

/**
 * How tall a field is: 'small' and unset are compact, with 'small' also making the label small;
 * 'large' is comfortable
 */
export type FrFieldSize = 'small' | 'large';

/**
 * Props every labelled field shares. The label goes above the field, unless the field also takes
 * LABEL_POSITION_PROP and puts it inside
 */
export const LABEL_PROPS = {
  /** The label above the field, or inside it with labelPosition 'inside' */
  label: { type: String, default: undefined },
  /** A line of help between the label and the field */
  description: { type: String, default: undefined },
  /** An icon before the label, as an mdi name */
  labelIcon: { type: String, default: undefined },
  /** The label icon's colour, one of the tones */
  labelIconColor: {
    type: String as PropType<FrFieldGroupIconColor>,
    default: undefined,
    validator: (value: string) =>
      ['primary', 'success', 'info', 'warning', 'danger'].includes(value),
  },
  /** 'small' suits compact fields, such as the parts of a duration. Unset, it follows `size` */
  labelSize: {
    type: String as PropType<'small'>,
    default: undefined,
    validator: (value: string) => ['small'].includes(value),
  },
  /** Holds the field at this width, in pixels or any CSS length, rather than filling its row */
  width: { type: [Number, String], default: undefined },
};

/** The prop of a field with a box, which can take its label inside */
export const LABEL_POSITION_PROP = {
  /**
   * 'inside' puts the label in the field, floating to its top edge once the field holds a value.
   * Unset, the app's default (the plugin's labelPosition or an FrFieldDefaultsProvider), else
   * 'above'
   */
  labelPosition: {
    type: String as PropType<FrLabelPosition>,
    default: undefined,
    validator: (value: string) => ['above', 'inside'].includes(value),
  },
};

/** The props useFieldLabelling reads */
interface LabelledFieldProps {
  readonly label?: string;
  readonly description?: string;
  readonly labelIcon?: string;
  readonly labelIconColor?: FrFieldGroupIconColor;
  readonly labelSize?: 'small';
  readonly width?: number | string;
  readonly id?: string;
  readonly required?: boolean;
  readonly invalid?: boolean;
  readonly error?: string;
  readonly size?: FrFieldSize;
  readonly labelPosition?: FrLabelPosition;
}

/** What a field draws in its inside label: the label, its icon and the required mark */
export interface FrInsideLabel {
  label: string;
  icon?: string;
  iconColor?: FrFieldGroupIconColor;
  required: boolean;
}

/** The feral field look every labelled field shares: solo, rounded, compact unless 'large' */
export function fieldLook(size: FrFieldSize | undefined) {
  return {
    variant: 'solo',
    rounded: 'lg',
    density: size === 'large' ? 'comfortable' : 'compact',
  } as const;
}

/**
 * The field sits inside an FrFieldGroup, so class and style lay out the group and every other
 * attribute, such as listeners and aria-*, goes on to the field. `field` is a ref to the Vuetify
 * field, read for whether its own rules, such as required, have failed. `canBeInside` is for the
 * fields with a box, which take LABEL_POSITION_PROP: their label moves into the Vuetify field when
 * labelPosition, or the app's default, is 'inside'. Then the group keeps only the description, and
 * `insideLabel` says what the field's label slot draws
 */
export function useFieldLabelling(
  props: LabelledFieldProps,
  field?: Ref<{ isValid?: boolean | null } | null>,
  { canBeInside = false }: { canBeInside?: boolean } = {},
) {
  const attrs = useAttrs();
  const defaults = useFieldDefaults();
  const insideLabel = computed<FrInsideLabel | undefined>(() =>
    canBeInside && props.label && (props.labelPosition ?? defaults.value.labelPosition) === 'inside'
      ? {
          label: props.label,
          icon: props.labelIcon,
          iconColor: props.labelIconColor,
          required: Boolean(props.required),
        }
      : undefined,
  );
  const generatedId = useId();
  const fieldId = computed(() => props.id || generatedId);
  const labelAbove = computed(() => (insideLabel.value ? undefined : props.label));
  const labelId = computed(() => (labelAbove.value ? `${fieldId.value}-label` : undefined));
  const descriptionId = computed(() =>
    props.description ? `${fieldId.value}-description` : undefined,
  );

  const groupAttrs = computed(() => ({
    // A field given an id puts <id>-box around the field itself (not its label), which the
    // acceptance drivers click to open it
    boxId: props.id ? `${props.id}-box` : undefined,
    // A wrapped field grows to fill a flex row, as the bare field would
    class: ['fr-field-group--field', 'field-group--field', attrs.class],
    style:
      props.width === undefined
        ? attrs.style
        : [attrs.style, { width: cssLength(props.width), flex: '0 0 auto' }],
    label: labelAbove.value,
    fieldId: fieldId.value,
    labelId: labelId.value,
    descriptionId: descriptionId.value,
    description: props.description,
    required: Boolean(labelAbove.value) && props.required,
    icon: props.labelIcon,
    iconColor: props.labelIconColor,
    size: props.labelSize ?? (props.size === 'small' ? ('small' as const) : undefined),
  }));

  const fieldAttrs = computed(() => {
    const rest: Record<string, unknown> = { ...attrs };
    delete rest.class;
    delete rest.style;
    // Vuetify points the input at its messages, but a host's aria-describedby would replace
    // that, so they are joined here with the description. The messages element only exists
    // while there is a message
    rest['aria-describedby'] = [
      descriptionId.value,
      `${fieldId.value}-messages`,
      attrs['aria-describedby'],
    ]
      .filter(Boolean)
      .join(' ');
    // Vuetify sets neither of these itself
    rest['aria-invalid'] =
      props.invalid || props.error || field?.value?.isValid === false ? 'true' : undefined;
    rest['aria-required'] = props.required ? 'true' : undefined;
    // Vuetify draws the label inside, floating, and points it at the input
    if (insideLabel.value) {
      rest.label = insideLabel.value.label;
    }
    return rest;
  });

  return { fieldId, groupAttrs, fieldAttrs, insideLabel };
}

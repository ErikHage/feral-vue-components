import { computed, type PropType, type Ref, useAttrs, useId } from 'vue';
import type { ValidationRule } from 'vuetify';
import type { FrFieldGroupIconColor } from '../components/FrFieldGroup/types';

/** A Vuetify validation rule: a function of the value giving true, or the message to show */
export type FrFieldRule = ValidationRule;

/**
 * How tall a field is: 'small' and unset are compact, with 'small' also making the label small;
 * 'large' is comfortable
 */
export type FrFieldSize = 'small' | 'large';

/** Props every labelled field shares. The label always goes above the field, never inside it */
export const LABEL_PROPS = {
  /** The label above the field */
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
 * field, read for whether its own rules, such as required, have failed
 */
export function useFieldLabelling(
  props: LabelledFieldProps,
  field?: Ref<{ isValid?: boolean | null } | null>,
) {
  const attrs = useAttrs();
  const generatedId = useId();
  const fieldId = computed(() => props.id || generatedId);
  const labelId = computed(() => (props.label ? `${fieldId.value}-label` : undefined));
  const descriptionId = computed(() =>
    props.description ? `${fieldId.value}-description` : undefined,
  );

  const groupAttrs = computed(() => ({
    // A field given an id puts <id>-box around the field itself (not its label), which the
    // acceptance drivers click to open it
    boxId: props.id ? `${props.id}-box` : undefined,
    // A wrapped field grows to fill a flex row, as the bare field would
    class: ['field-group--field', attrs.class],
    style:
      props.width === undefined
        ? attrs.style
        : [attrs.style, { width: cssLength(props.width), flex: '0 0 auto' }],
    label: props.label,
    fieldId: fieldId.value,
    labelId: labelId.value,
    descriptionId: descriptionId.value,
    description: props.description,
    required: Boolean(props.label) && props.required,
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
    return rest;
  });

  return { fieldId, groupAttrs, fieldAttrs };
}

/** A bare number, even written as a string such as width="320", is in pixels */
function cssLength(value: number | string): string {
  return /^\d+(\.\d+)?$/.test(String(value)) ? `${value}px` : String(value);
}

import { computed, defineComponent, type PropType, provide } from 'vue';
import {
  FR_FIELD_DEFAULTS,
  type FrLabelPosition,
  mergeFieldDefaults,
  useFieldDefaults,
} from '../../utils/field-defaults';

/**
 * Gives the fields in its slot their defaults, such as where the label goes. A setting not given
 * keeps the outer provider's, or the plugin's
 */
export const FrFieldDefaultsProviderComponent = defineComponent({
  name: 'FrFieldDefaultsProvider',
  props: {
    /** 'inside' puts the labels of the fields with a box (FrTextField, FrSelect...) inside them */
    labelPosition: {
      type: String as PropType<FrLabelPosition>,
      default: undefined,
      validator: (value: string) => ['above', 'inside'].includes(value),
    },
  },
  setup(props, { slots }) {
    const outer = useFieldDefaults();
    provide(
      FR_FIELD_DEFAULTS,
      computed(() => mergeFieldDefaults(outer.value, { labelPosition: props.labelPosition })),
    );
    return () => slots.default?.();
  },
});

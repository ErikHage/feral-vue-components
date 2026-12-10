import { computed, defineComponent, type PropType, provide } from 'vue';
import { FR_LABELS, type FrLabelsOverride, mergeFrLabels, useFrLabels } from './labels';

/**
 * Gives the components in its slot their built-in text, such as for another language. Each
 * label not given keeps the outer provider's, or the English one
 */
export const FrLabelsProviderComponent = defineComponent({
  name: 'FrLabelsProvider',
  props: {
    labels: { type: Object as PropType<FrLabelsOverride>, default: () => ({}) },
  },
  setup(props, { slots }) {
    const outer = useFrLabels();
    provide(
      FR_LABELS,
      computed(() => mergeFrLabels(outer.value, props.labels)),
    );
    return () => slots.default?.();
  },
});

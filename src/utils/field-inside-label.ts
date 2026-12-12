import { defineComponent, h, type PropType } from 'vue';
import { VIcon } from 'vuetify/components/VIcon';
import type { FrFieldGroupIconColor } from '../components/FrFieldGroup/types';
import { vuetifyColor } from './colors';

/**
 * A field's label drawn inside it, for VField's `label` slot: the label icon, the label and the
 * required mark, as FrFieldGroup draws them above a field. The mark is hidden from assistive
 * technology, so the input is named by the label alone
 */
export const FieldInsideLabel = defineComponent({
  name: 'FieldInsideLabel',
  props: {
    label: { type: String, required: true },
    icon: { type: String, default: undefined },
    iconColor: { type: String as PropType<FrFieldGroupIconColor>, default: undefined },
    required: { type: Boolean, default: false },
  },
  setup(props) {
    return () => [
      props.icon
        ? h(VIcon, {
            icon: props.icon,
            color: vuetifyColor(props.iconColor),
            size: 'x-small',
            class: 'fr-field-inside-label__icon me-1',
          })
        : null,
      props.label,
      props.required ? h('span', { 'aria-hidden': 'true' }, ' *') : null,
    ];
  },
});

import { defineComponent, h, type PropType } from 'vue';
import { useLocale } from 'vuetify';
import { VIcon } from 'vuetify/components/VIcon';

/** What VField hands its clear slot as `props`: the click, focus and blur handlers, and tabindex */
type ClearActions = Record<string, unknown> & { onClick?: (event: Event) => void };

/**
 * A field's clear button, for VField's `clear` slot. Vuetify names its own "Clear {label}" from
 * the label it draws inside the field, which a labelled Fr field never passes it, so the button
 * was named "Clear " alone. This one is named from the label above the field instead. Its icon
 * comes from VField, which provides it through defaults
 */
export const FieldClearIcon = defineComponent({
  name: 'FieldClearIcon',
  props: {
    /** The field's label, as it shows above the field */
    label: { type: String, default: undefined },
    /** The props VField hands its clear slot */
    actions: { type: Object as PropType<ClearActions>, required: true },
  },
  setup(props) {
    const { t } = useLocale();

    // As Vuetify's own clear icon: Enter and Space click it
    function onKeydown(event: KeyboardEvent) {
      if (event.key !== 'Enter' && event.key !== ' ') {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      props.actions.onClick?.(new MouseEvent('click'));
    }

    return () =>
      h(VIcon, {
        ...props.actions,
        'aria-label': t('$vuetify.input.clear', props.label ?? '').trim(),
        onKeydown,
      });
  },
});

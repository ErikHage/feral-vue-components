import { defineComponent, type InjectionKey, type PropType, provide } from 'vue';
import type { FrBtnVariant } from './types';

/** What a surface tells the FrBtns inside it, where the buttons don't say otherwise */
export interface FrBtnContext {
  /** Their variant, such as text in an action bar */
  readonly variant?: FrBtnVariant;
  /** Filled buttons without their shadow, such as in a button group */
  readonly flat?: boolean;
}

export const FR_BTN_CONTEXT: InjectionKey<FrBtnContext> = Symbol('FrBtnContext');

/**
 * Gives the FrBtns in its slot a default variant, or no shadow. Internal: FrCard's and FrDialog's
 * action bars make their buttons text buttons, and FrButtonGroup makes its buttons flat. A
 * button's own `variant` still wins
 */
export const FrBtnContextProvider = defineComponent({
  name: 'FrBtnContextProvider',
  props: {
    variant: { type: String as PropType<FrBtnVariant>, default: undefined },
    flat: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    provide(FR_BTN_CONTEXT, props);
    return () => slots.default?.();
  },
});

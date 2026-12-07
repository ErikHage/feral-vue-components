import type { Directive, DirectiveBinding, VNode } from 'vue';
import { Tooltip } from 'vuetify/directives';

/** Which side of its element a tooltip shows on */
export type FrTooltipLocation = 'top' | 'bottom' | 'left' | 'right';

/**
 * What `v-fr-tooltip` takes: the text, or `{ text, location }`. No text (null, undefined or '')
 * shows no tooltip
 */
export type FrTooltipValue =
  | string
  | number
  | null
  | undefined
  | { text?: string | number | null; location?: FrTooltipLocation };

type TooltipBinding = Parameters<NonNullable<typeof Tooltip.mounted>>[1];
type TooltipHook = (el: HTMLElement, binding: TooltipBinding, vnode: VNode) => void;

// Vuetify types its hooks as taking the previous vnode, which none of them reads, and as optional,
// though it defines all three
const tooltip = Tooltip as unknown as Record<'mounted' | 'updated' | 'unmounted', TooltipHook>;

// Vuetify's directive renders each tooltip in a tree of its own, where Vue's ids start again, so
// every tooltip would be v-tooltip-v-0 and each element described by the first. Each element gets
// an id of its own instead, kept while it lives
const ids = new WeakMap<HTMLElement, string>();
let count = 0;

function idOf(el: HTMLElement): string {
  let id = ids.get(el);
  if (id === undefined) {
    id = `fr-tooltip-${++count}`;
    ids.set(el, id);
  }
  return id;
}

/** The binding as Vuetify's directive takes it: `{ text, location, id }`, text a string, no arg */
function normalise(el: HTMLElement, binding: DirectiveBinding<FrTooltipValue>): TooltipBinding {
  const value = binding.value;
  const { text, location } = value !== null && typeof value === 'object' ? value : { text: value };
  return {
    ...binding,
    arg: undefined,
    value: { text: text || text === 0 ? String(text) : '', location, id: idOf(el) },
  } as TooltipBinding;
}

/**
 * `v-fr-tooltip="text"`, or `v-fr-tooltip="{ text, location }"` with location top, bottom, left
 * or right: Vuetify's tooltip on the element, shown on hover and focus. No text shows no tooltip.
 * FeralComponents registers it; it is not `v-tooltip`, which Vuetify's auto-import takes for its
 * own
 */
export const vFrTooltip: Directive<HTMLElement, FrTooltipValue> = {
  mounted: (el, binding, vnode) => tooltip.mounted(el, normalise(el, binding), vnode),
  updated: (el, binding, vnode) => tooltip.updated(el, normalise(el, binding), vnode),
  unmounted: (el, binding, vnode) => tooltip.unmounted(el, normalise(el, binding), vnode),
};

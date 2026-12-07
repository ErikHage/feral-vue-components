import FrMenuComponent from './FrMenu.vue';

export type {
  FrMenuActivatorScope,
  FrMenuDivider,
  FrMenuItem,
  FrMenuLocation,
  FrMenuOption,
  FrMenuPosition,
} from './types';

/**
 * A panel that opens from its activator: bind the `activator` slot's `props` onto what opens it.
 * It shows a list of `items` to choose from, each `{ value, label, icon?, detail?, disabled? }` or
 * `{ divider: true }`, and emits `select` with the chosen value; or any content in its default
 * slot. `selected` marks the current item, `location` places it beside the activator
 * (`bottom-start` by default), and `position` opens it at a point instead, such as where the
 * viewer right-clicked. It closes when its content is clicked, unless `keep-open`. VMenu's other
 * props, such as `open-on-hover` and `offset`, still reach it but are not typed
 */
export const FrMenu = FrMenuComponent;

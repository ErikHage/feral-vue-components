/**
 * The top bar of an app frame, FrAppShell's and FrAppFrame's alike: the page's colour, 72px tall,
 * with a shadow once the page scrolls. Bound to their `v-app-bar` with `v-bind`
 */
export const appBarProps = {
  color: 'background',
  height: 72,
  scrollBehavior: 'elevate',
  scrollThreshold: '1',
  class: 'ps-4 pe-8',
} as const;

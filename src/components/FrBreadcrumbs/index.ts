import FrBreadcrumbsComponent from './FrBreadcrumbs.vue';

export type { FrBreadcrumbItem } from './types';

/**
 * The trail to the current page, as a "Breadcrumb" nav landmark. Each of `items` is
 * `{ title, to }`, `{ title, href }` or `{ title }`; the last is the current page. Compact, on one
 * line, with chevrons between the items, and flush with the page's content beneath it
 */
export const FrBreadcrumbs = FrBreadcrumbsComponent;

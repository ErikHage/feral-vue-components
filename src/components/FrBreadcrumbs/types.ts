import type { VBreadcrumbsItem } from 'vuetify/components/VBreadcrumbs';

/** One step of an FrBreadcrumbs trail */
export interface FrBreadcrumbItem {
  title: string;
  /** A route location to link to */
  to?: InstanceType<typeof VBreadcrumbsItem>['$props']['to'];
  /** A plain URL to link to, in place of `to` */
  href?: string;
  /** Not a link, though it has `to` or `href` */
  disabled?: boolean;
}

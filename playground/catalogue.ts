import type { FrAppNavigationSection } from '../src';
import type { ComponentPage } from './pages';

/** A group of like components in the playground's menu */
interface CatalogueSection {
  /** The menu's heading */
  label: string;
  /** The breadcrumb's text */
  title: string;
  /** Each component's name and its menu icon, in the menu's order */
  components: Record<string, string>;
}

const catalogue: CatalogueSection[] = [
  {
    label: 'APP SHELL',
    title: 'App shell',
    components: {
      FrAppShell: 'mdi-application-outline',
      FrAppFrame: 'mdi-dock-top',
      FrAppNavigationDrawer: 'mdi-page-layout-sidebar-left',
      FrAppLogo: 'mdi-alpha-f-circle-outline',
      FrAppUserMenu: 'mdi-account-circle-outline',
      FrAppSettingsMenu: 'mdi-cog-outline',
      FrThemeMenu: 'mdi-palette-outline',
      FrCommandPalette: 'mdi-apple-keyboard-command',
      FrLabelsProvider: 'mdi-translate',
    },
  },
  {
    label: 'LAYOUT',
    title: 'Layout',
    components: {
      FrContainer: 'mdi-crop-free',
      FrGrid: 'mdi-view-grid-outline',
      FrRow: 'mdi-table-row',
      FrCol: 'mdi-table-column',
      FrStack: 'mdi-view-sequential-outline',
      FrSidebar: 'mdi-page-layout-sidebar-left',
      FrSplitter: 'mdi-arrow-split-vertical',
      FrInline: 'mdi-view-column-outline',
      FrSpacer: 'mdi-arrow-expand-horizontal',
      FrDivider: 'mdi-minus',
      FrSurface: 'mdi-file-outline',
      FrScrollArea: 'mdi-arrow-up-down-bold-outline',
      FrCard: 'mdi-card-outline',
    },
  },
  {
    label: 'TEXT AND MEDIA',
    title: 'Text and media',
    components: {
      FrPageTitle: 'mdi-format-header-1',
      FrText: 'mdi-format-text',
      FrProse: 'mdi-text-long',
      FrDisplayScale: 'mdi-magnify-plus-outline',
      FrOverlay: 'mdi-layers-outline',
      FrStamp: 'mdi-stamper',
      FrCodeBlock: 'mdi-code-braces',
      FrIcon: 'mdi-shape-outline',
      FrImage: 'mdi-image-outline',
      FrImageGallery: 'mdi-image-multiple-outline',
      FrAvatar: 'mdi-account-box-outline',
      FrBadge: 'mdi-bell-badge-outline',
      FrChip: 'mdi-label-outline',
      FrFadeIn: 'mdi-transition',
    },
  },
  {
    label: 'ACTIONS',
    title: 'Actions',
    components: {
      FrBtn: 'mdi-gesture-tap-button',
      FrIconBtn: 'mdi-gesture-tap',
      FrButtonGroup: 'mdi-view-column-outline',
      FrFab: 'mdi-plus-circle-outline',
      FrBackToTop: 'mdi-arrow-up-circle-outline',
    },
  },
  {
    label: 'NAVIGATION',
    title: 'Navigation',
    components: {
      FrTabs: 'mdi-tab',
      FrBreadcrumbs: 'mdi-map-marker-path',
      FrSteps: 'mdi-debug-step-over',
      FrMenu: 'mdi-menu-open',
    },
  },
  {
    label: 'FORMS',
    title: 'Forms',
    components: {
      FrForm: 'mdi-clipboard-edit-outline',
      FrFieldGroup: 'mdi-group',
      FrFieldDefaultsProvider: 'mdi-form-select',
      FrTextField: 'mdi-form-textbox',
      FrTextarea: 'mdi-form-textarea',
      FrCopyField: 'mdi-content-copy',
      FrDateField: 'mdi-calendar',
      FrDateRangeField: 'mdi-calendar-range',
      FrTimeField: 'mdi-clock-outline',
      FrColorField: 'mdi-palette-outline',
      FrSelect: 'mdi-form-dropdown',
      FrAutocomplete: 'mdi-text-search',
      FrFileField: 'mdi-paperclip',
      FrFileDropZone: 'mdi-cloud-upload-outline',
      FrCheckbox: 'mdi-checkbox-marked-outline',
      FrCheckboxGroup: 'mdi-checkbox-multiple-marked-outline',
      FrSegmentedControl: 'mdi-view-parallel-outline',
      FrToggleSwitch: 'mdi-toggle-switch-outline',
      FrSlider: 'mdi-tune-variant',
      FrChipGroup: 'mdi-label-multiple-outline',
    },
  },
  {
    label: 'DATA',
    title: 'Data',
    components: {
      FrTable: 'mdi-table',
      FrDataTable: 'mdi-table-search',
      FrList: 'mdi-format-list-bulleted',
      FrListItem: 'mdi-format-list-text',
      FrListHeader: 'mdi-format-list-group',
      FrTree: 'mdi-file-tree-outline',
      FrDiary: 'mdi-notebook-outline',
      FrTimeline: 'mdi-timeline-outline',
      FrTile: 'mdi-square-rounded',
      FrTileActions: 'mdi-dots-horizontal',
      FrChartFrame: 'mdi-chart-line',
      FrAccordion: 'mdi-view-agenda-outline',
      FrAccordionPanel: 'mdi-chevron-down-box-outline',
    },
  },
  {
    label: 'FEEDBACK',
    title: 'Feedback',
    components: {
      FrAlert: 'mdi-alert-circle-outline',
      FrSnackbarQueue: 'mdi-message-text-outline',
      FrProgressBar: 'mdi-progress-helper',
      FrSpinner: 'mdi-loading',
      FrSkeleton: 'mdi-format-align-left',
    },
  },
  {
    label: 'OVERLAYS',
    title: 'Overlays',
    components: {
      FrDialog: 'mdi-dock-window',
      FrConfirmationDialog: 'mdi-help-circle-outline',
      FrTooltip: 'mdi-tooltip-text-outline',
    },
  },
];

/** The section for a page that no catalogue section names, so a new page is never left out */
const other: CatalogueSection = { label: 'OTHER', title: 'Other', components: {} };

export interface PlaygroundSection extends FrAppNavigationSection {
  label: string;
  title: string;
}

/** The menu's sections, from the pages that exist. A section with no pages is left out */
export function buildSections(pages: ComponentPage[]): PlaygroundSection[] {
  const byName = new Map(pages.map((page) => [page.name, page]));
  const listed = new Set(catalogue.flatMap((section) => Object.keys(section.components)));
  const unlisted = pages.filter((page) => !listed.has(page.name));

  return [...catalogue, other]
    .map((section) => {
      const entries =
        section === other
          ? unlisted.map((page): [ComponentPage, string] => [page, 'mdi-puzzle-outline'])
          : Object.entries(section.components)
              .filter(([name]) => byName.has(name))
              .map(([name, icon]): [ComponentPage, string] => [byName.get(name)!, icon]);
      return {
        label: section.label,
        title: section.title,
        items: entries.map(([page, icon]) => ({
          value: page.name,
          title: page.name,
          icon,
          to: page.path,
        })),
      };
    })
    .filter((section) => section.items.length > 0);
}

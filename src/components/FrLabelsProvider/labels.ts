import { computed, type ComputedRef, inject, type InjectionKey } from 'vue';

/**
 * Every text that the components show or read out on their own, in English by default. A
 * component's own prop, such as FrBackToTop's `label`, wins over these. Text that takes a value is
 * a function of it
 */
export interface FrLabels {
  /** What screen readers hear while something loads (FrSpinner, FrSkeleton) */
  loading: string;
  /** The name of a select's or an autocomplete's list, when the field has no label */
  options: string;
  appNavigationDrawer: { main: string; collapse: string; expand: string };
  appSettingsMenu: { settings: string };
  appShell: { menu: string; search: string; searchPlaceholder: string; commandPalette: string };
  backToTop: string;
  breadcrumbs: string;
  chip: { remove: (label: string) => string };
  colorField: { pick: (label?: string) => string };
  commandPalette: { title: string; results: string; count: (count: number) => string };
  confirmationDialog: { confirm: string };
  dateField: { choose: string };
  dateRangeField: { choose: string; presets: string };
  diary: { days: string; older: string; newer: string };
  fileDropZone: { prompt: string };
  fileField: { chooseOne: string; chooseMany: string };
  imageGallery: {
    previous: string;
    next: string;
    position: (index: number, count: number) => string;
  };
  steps: { done: string; toCome: string };
  table: { first: string; previous: string; next: string; last: string; pageSize: string };
  tabs: { close: string };
  themeMenu: { theme: string };
  timeField: {
    choose: string;
    open: (label?: string) => string;
    invalid: (example: string) => string;
    between: (min: string, max: string) => string;
    from: (min: string) => string;
    until: (max: string) => string;
  };
}

/** Some of the labels: a group's own labels can be given in part */
export type FrLabelsOverride = {
  [Key in keyof FrLabels]?: FrLabels[Key] extends string | ((...args: never[]) => string)
    ? FrLabels[Key]
    : Partial<FrLabels[Key]>;
};

/** The English labels, used where no FrLabelsProvider gives others */
export const frDefaultLabels: FrLabels = {
  loading: 'Loading',
  options: 'Options',
  appNavigationDrawer: {
    main: 'Main',
    collapse: 'Collapse navigation',
    expand: 'Expand navigation',
  },
  appSettingsMenu: { settings: 'Settings' },
  appShell: {
    menu: 'Menu',
    search: 'Search',
    searchPlaceholder: 'Search...',
    commandPalette: 'Open the command palette (Ctrl+K)',
  },
  backToTop: 'Back to top',
  breadcrumbs: 'Breadcrumb',
  chip: { remove: (label) => `Remove ${label}` },
  colorField: { pick: (label) => (label ? `Pick ${label}` : 'Pick a color') },
  commandPalette: {
    title: 'Command palette',
    results: 'Results',
    count: (count) =>
      count === 0 ? 'No matches found' : `${count} ${count === 1 ? 'result' : 'results'}`,
  },
  confirmationDialog: { confirm: 'Confirm' },
  dateField: { choose: 'Choose a date' },
  dateRangeField: { choose: 'Choose dates', presets: 'Preset ranges' },
  diary: { days: 'Days', older: 'Older', newer: 'Newer' },
  fileDropZone: { prompt: 'Click or drag files here' },
  fileField: { chooseOne: 'Choose a file', chooseMany: 'Choose files' },
  imageGallery: {
    previous: 'Previous photo',
    next: 'Next photo',
    position: (index, count) => `${index} of ${count}`,
  },
  steps: { done: 'completed', toCome: 'not started' },
  table: {
    first: 'First',
    previous: 'Previous',
    next: 'Next',
    last: 'Last',
    pageSize: 'Page size',
  },
  tabs: { close: 'Close' },
  themeMenu: { theme: 'Theme' },
  timeField: {
    choose: 'Choose a time',
    open: (label) => (label ? `Choose ${label}` : 'Choose a time'),
    invalid: (example) => `Enter a time such as ${example}`,
    between: (min, max) => `Choose a time between ${min} and ${max}`,
    from: (min) => `Choose a time from ${min}`,
    until: (max) => `Choose a time until ${max}`,
  },
};

export const FR_LABELS: InjectionKey<ComputedRef<FrLabels>> = Symbol('FrLabels');

/** The given labels over the base ones, group by group */
export function mergeFrLabels(base: FrLabels, override: FrLabelsOverride = {}): FrLabels {
  const merged = { ...base } as Record<string, unknown>;
  for (const [key, value] of Object.entries(override)) {
    if (value === undefined) continue;
    const current = merged[key];
    merged[key] =
      typeof value === 'object' && typeof current === 'object' ? { ...current, ...value } : value;
  }
  return merged as unknown as FrLabels;
}

/** The labels from the nearest FrLabelsProvider, or the English ones */
export function useFrLabels(): ComputedRef<FrLabels> {
  return inject(
    FR_LABELS,
    computed(() => frDefaultLabels),
    false,
  );
}

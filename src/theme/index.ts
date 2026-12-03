import type { ThemeDefinition, VuetifyOptions } from 'vuetify';
import { aliases, mdi } from 'vuetify/iconsets/mdi';
import { mergeDeep } from '../utils/merge-deep';

// The colours are Vuetify 4.3's own dark and light colours, written out so that a Vuetify upgrade
// can't recolour the feral apps. Every app gets the same palette from here; anything not named
// (the on- colours, the variables) still comes from Vuetify, chosen by `dark`
export const feralDark: ThemeDefinition = {
  dark: true,
  colors: {
    background: '#121212',
    surface: '#212121',
    'surface-bright': '#ccbfd6',
    'surface-light': '#424242',
    'surface-variant': '#c8c8c8',
    'on-surface-variant': '#000000',
    primary: '#2196F3',
    'primary-darken-1': '#277CC1',
    secondary: '#54B6B2',
    'secondary-darken-1': '#48A9A6',
    error: '#CF6679',
    info: '#2196F3',
    success: '#4CAF50',
    warning: '#FB8C00',
  },
};

export const feralLight: ThemeDefinition = {
  dark: false,
  colors: {
    background: '#FFFFFF',
    surface: '#FFFFFF',
    'surface-bright': '#FFFFFF',
    'surface-light': '#EEEEEE',
    'surface-variant': '#424242',
    'on-surface-variant': '#EEEEEE',
    primary: '#1867C0',
    'primary-darken-1': '#1F5592',
    secondary: '#48A9A6',
    'secondary-darken-1': '#018786',
    error: '#B00020',
    info: '#2196F3',
    success: '#4CAF50',
    warning: '#FB8C00',
  },
};

/** A dark theme with lighter surfaces and softer colours than `feralDark` */
export const feralDim: ThemeDefinition = {
  dark: true,
  colors: {
    background: '#1E2228',
    surface: '#2A2F36',
    'surface-bright': '#4A515B',
    'surface-light': '#3A4049',
    'surface-variant': '#C8CCD2',
    'on-surface-variant': '#1E2228',
    primary: '#64A8E8',
    'primary-darken-1': '#4F8FCC',
    secondary: '#6FC1BD',
    'secondary-darken-1': '#5AA9A5',
    error: '#E0868F',
    info: '#64A8E8',
    success: '#7BC47F',
    warning: '#F0A54A',
  },
};

/**
 * A dark theme on black. Each colour has a contrast of 7:1 or more on the background (WCAG AAA).
 * The text, borders and disabled items are also stronger than in `feralDark`
 */
export const feralHighContrast: ThemeDefinition = {
  dark: true,
  colors: {
    background: '#000000',
    surface: '#0A0A0A',
    'surface-bright': '#3A3A3A',
    'surface-light': '#2A2A2A',
    'surface-variant': '#FFFFFF',
    'on-surface-variant': '#000000',
    primary: '#4DB8FF',
    'primary-darken-1': '#33A6FF',
    secondary: '#5CE6DF',
    'secondary-darken-1': '#3FD3CB',
    error: '#FF6B81',
    info: '#4DB8FF',
    success: '#5CFF7A',
    warning: '#FFC233',
  },
  variables: {
    'border-opacity': 0.4,
    'medium-emphasis-opacity': 0.87,
    'disabled-opacity': 0.6,
  },
};

/** A theme that the module supplies */
export interface FeralTheme {
  /** The short id that an app lists in `themes`, and that FrThemeMenu reports */
  id: string;
  /** The name of the theme in Vuetify */
  name: string;
  /** The name of the theme in the theme menu */
  title: string;
  /** The icon of the theme in the theme menu */
  icon: string;
  definition: ThemeDefinition;
}

/** All the themes that the module supplies, by id */
export const feralThemes = {
  light: {
    id: 'light',
    name: 'feralLight',
    title: 'Light',
    icon: 'mdi-white-balance-sunny',
    definition: feralLight,
  },
  dark: {
    id: 'dark',
    name: 'feralDark',
    title: 'Dark',
    icon: 'mdi-moon-waning-crescent',
    definition: feralDark,
  },
  dim: {
    id: 'dim',
    name: 'feralDim',
    title: 'Dim',
    icon: 'mdi-weather-night',
    definition: feralDim,
  },
  'high-contrast': {
    id: 'high-contrast',
    name: 'feralHighContrast',
    title: 'High contrast',
    icon: 'mdi-contrast-circle',
    definition: feralHighContrast,
  },
} as const satisfies Record<string, FeralTheme>;

/** The id of a theme that the module supplies */
export type FeralThemeId = keyof typeof feralThemes;

/** The ids of the themes that an app gets when it does not give `themes` */
export const defaultFeralThemeIds: readonly FeralThemeId[] = ['dark', 'light'];

export interface FeralVuetifyOptions extends VuetifyOptions {
  /**
   * The ids of the themes that the app uses, in the order that the theme menu shows them. The
   * first theme is the default theme. If you do not give this option, the app gets `dark` and
   * `light`
   */
  themes?: readonly FeralThemeId[];
}

/**
 * Vuetify options carrying the feral themes and the mdi icon set. Pass the result to
 * `createVuetify`. `themes` selects the feral themes that the app uses. The function merges the
 * other options deeply, so an app changes only what it names. The app imports `vuetify/styles`
 * and `@mdi/font/css/materialdesignicons.css` itself.
 * @throws Error if `themes` is empty, or if it contains an id that is not a feral theme
 */
export function createFeralVuetifyOptions({
  themes: ids = defaultFeralThemeIds,
  ...overrides
}: FeralVuetifyOptions = {}): VuetifyOptions {
  if (ids.length === 0) {
    throw new Error('createFeralVuetifyOptions: `themes` must contain one or more theme ids');
  }
  const themes: Record<string, ThemeDefinition> = {};
  for (const id of ids) {
    if (!Object.hasOwn(feralThemes, id)) {
      throw new Error(
        `createFeralVuetifyOptions: "${id}" is not a feral theme. ` +
          `Use one of: ${Object.keys(feralThemes).join(', ')}`,
      );
    }
    const theme = feralThemes[id];
    themes[theme.name] = theme.definition;
  }
  const options: VuetifyOptions = {
    theme: {
      defaultTheme: feralThemes[ids[0]!].name,
      themes,
    },
    icons: {
      defaultSet: 'mdi',
      aliases,
      sets: { mdi },
    },
  };
  return mergeDeep(options, overrides);
}

import { feralThemes, type FeralThemeId } from '../../theme';

/**
 * A theme the user can pick: the id of a feral theme, or `system`, which follows the light or
 * dark setting of the device
 */
export type FrThemeMenuValue = FeralThemeId | 'system';

export interface FrThemeMenuOption {
  value: FrThemeMenuValue;
  title: string;
  icon: string;
}

/** The System choice, which the menu shows last */
export const frThemeMenuSystemOption: FrThemeMenuOption = {
  value: 'system',
  title: 'System',
  icon: 'mdi-monitor',
};

/**
 * All the choices that FrThemeMenu can show. The menu shows only the themes that the app
 * registered, in the order of the app's `themes` option, then System
 */
export const frThemeMenuOptions: readonly FrThemeMenuOption[] = [
  ...Object.values(feralThemes).map(({ id, title, icon }) => ({ value: id, title, icon })),
  frThemeMenuSystemOption,
];

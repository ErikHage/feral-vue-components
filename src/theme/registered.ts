import { computed } from 'vue';
import { useTheme } from 'vuetify';
import { feralThemes, type FeralThemeId } from '.';

export type RegisteredFeralTheme = (typeof feralThemes)[FeralThemeId];

const byName = new Map<string, RegisteredFeralTheme>(
  Object.values(feralThemes).map((theme) => [theme.name, theme]),
);

/**
 * The feral themes that the app registered with Vuetify, in the order of the app's `themes`
 * option. Also the first light theme and the first dark theme, which "system" uses. Each is
 * undefined if the app registered no theme of that kind. Call it in a component's setup
 */
export function useFeralThemes() {
  const theme = useTheme();
  const themes = computed(() =>
    Object.keys(theme.themes.value).flatMap((name) => byName.get(name) ?? []),
  );
  const isDark = (entry: RegisteredFeralTheme) => Boolean(theme.themes.value[entry.name]?.dark);
  const firstLight = computed(() => themes.value.find((entry) => !isDark(entry)));
  const firstDark = computed(() => themes.value.find(isDark));
  /** True if "system" can follow the device: the app has a light theme and a dark theme */
  const hasSystem = computed(() => Boolean(firstLight.value && firstDark.value));
  return { themes, firstLight, firstDark, hasSystem };
}

import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useTheme } from 'vuetify';
import type { FrThemeMenuValue } from '../FrThemeMenu/options';
import { feralThemes } from '../../theme';
import { useFeralThemes, type RegisteredFeralTheme } from '../../theme/registered';
import { readThemePreference, storageKeys } from './storage';

/**
 * The theme picked in an app frame's theme menu (FrAppShell's or FrAppFrame's), kept in
 * localStorage under `<storagePrefix>.theme`. A stored theme is applied at once; `system` follows
 * the device as its colour scheme changes. Call it in a component's setup
 */
export function useStoredTheme(storagePrefix: () => string) {
  const theme = useTheme();
  const feral = useFeralThemes();
  const isDark = computed(() => theme.current.value.dark);
  const stored = readThemePreference(storagePrefix(), [
    ...feral.themes.value.map(({ id }) => id),
    ...(feral.hasSystem.value ? (['system'] as const) : []),
  ]);
  /** Until the user picks one, the theme the app started in */
  const preference = ref<FrThemeMenuValue>(
    stored ??
      Object.values(feralThemes).find(({ name }) => name === theme.name.value)?.id ??
      (isDark.value ? 'dark' : 'light'),
  );

  const systemLight =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: light)')
      : null;

  /**
   * The name of the Vuetify theme that a preference shows. `system` follows the device: the
   * app's first light theme or first dark theme, dark when it can't tell
   */
  function themeName(value: FrThemeMenuValue) {
    if (value !== 'system') {
      return feralThemes[value].name;
    }
    const entry = systemLight?.matches ? feral.firstLight.value : feral.firstDark.value;
    return entry!.name;
  }

  /** The theme that a toggle changes to: the first one of the other kind */
  const toggleTarget = computed<RegisteredFeralTheme | undefined>(() =>
    isDark.value ? feral.firstLight.value : feral.firstDark.value,
  );

  if (stored) {
    theme.change(themeName(stored));
  }

  /** Shows the theme picked, and keeps it */
  function apply(value: FrThemeMenuValue) {
    preference.value = value;
    localStorage.setItem(storageKeys(storagePrefix()).theme, value);
    theme.change(themeName(value));
  }

  function onSystemChange() {
    if (preference.value === 'system') {
      theme.change(themeName('system'));
    }
  }

  onMounted(() => systemLight?.addEventListener('change', onSystemChange));
  onBeforeUnmount(() => systemLight?.removeEventListener('change', onSystemChange));

  return { preference, apply, toggleTarget, hasSystem: feral.hasSystem };
}

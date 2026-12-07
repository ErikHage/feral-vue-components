import { computed } from 'vue';
import { useDisplay, useTheme } from 'vuetify';
import { useFeralThemes } from '../theme/registered';

/**
 * What an app needs to know about the viewer's screen, without reaching for Vuetify. Call it in a
 * component's setup:
 *
 * - `wide`: true from 840px up (Vuetify's md), where side-by-side layouts fit;
 * - `dark`: true while the current theme is dark;
 * - `setDark(dark)`: switches to the app's first dark (or light) feral theme, such as for a page
 *   embedded in a host that says which it uses. The choice is not stored, so the user's own
 *   choice in the theme menu comes back on the next visit. With no feral theme of that kind it
 *   does nothing
 */
export function useScreen() {
  const display = useDisplay();
  const theme = useTheme();
  const { firstDark, firstLight } = useFeralThemes();
  return {
    wide: computed(() => display.mdAndUp.value),
    dark: computed(() => theme.current.value.dark),
    setDark: (dark: boolean): void => {
      const entry = dark ? firstDark.value : firstLight.value;
      if (entry) {
        void theme.change(entry.name);
      }
    },
  };
}

import { defineComponent, h, nextTick } from 'vue';
import { useTheme } from 'vuetify';
import { useScreen, type FeralThemeId } from '../../src';
import { mountWithVuetify } from './helpers/mount';

/** Mounts a probe showing what useScreen says, with its setDark and Vuetify's theme to hand */
function mountScreen(themes?: FeralThemeId[]) {
  let screen!: ReturnType<typeof useScreen>;
  let theme!: ReturnType<typeof useTheme>;
  const Probe = defineComponent({
    setup() {
      screen = useScreen();
      theme = useTheme();
      return () => h('span', `${String(screen.wide.value)} ${String(screen.dark.value)}`);
    },
  });
  const wrapper = mountWithVuetify(Probe, {}, themes ? { themes } : {});
  return { wrapper, screen, theme };
}

describe('useScreen', () => {
  const width = window.innerWidth;

  afterEach(() => {
    window.innerWidth = width;
  });

  it('is wide from 840px up', () => {
    window.innerWidth = 840;

    expect(mountScreen().screen.wide.value).toBe(true);
  });

  it('is not wide below 840px', () => {
    window.innerWidth = 839;

    expect(mountScreen().screen.wide.value).toBe(false);
  });

  it('says whether the current theme is dark', () => {
    expect(mountScreen(['dark', 'light']).screen.dark.value).toBe(true);
    expect(mountScreen(['light', 'dark']).screen.dark.value).toBe(false);
  });

  it("switches to the app's first light theme and back to its first dark one", async () => {
    const { wrapper, screen, theme } = mountScreen(['high-contrast', 'dim', 'light']);

    screen.setDark(false);
    await nextTick();

    expect(theme.name.value).toBe('feralLight');
    expect(wrapper.text()).toContain('false');

    screen.setDark(true);
    await nextTick();

    expect(theme.name.value).toBe('feralHighContrast');
    expect(screen.dark.value).toBe(true);
  });

  it('stays on the current theme when the app has none of the kind asked for', async () => {
    const { screen, theme } = mountScreen(['dark', 'dim']);

    screen.setDark(false);
    await nextTick();

    expect(theme.name.value).toBe('feralDark');
  });
});

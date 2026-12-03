import { defineComponent, h } from 'vue';
import { useTheme } from 'vuetify';
import { aliases, mdi } from 'vuetify/iconsets/mdi';
import {
  createFeralVuetifyOptions,
  feralDark,
  feralDim,
  feralHighContrast,
  feralLight,
  feralThemes,
  type FeralThemeId,
} from '../../src';
import { mountWithVuetify } from './helpers/mount';

describe('createFeralVuetifyOptions', () => {
  it('defaults to the feral dark theme, with both feral themes defined', () => {
    const options = createFeralVuetifyOptions();

    expect(options.theme).toEqual({
      defaultTheme: 'feralDark',
      themes: { feralDark, feralLight },
    });
  });

  it('registers only the themes listed, in their order, the first as the default', () => {
    const options = createFeralVuetifyOptions({ themes: ['dim', 'light', 'high-contrast'] });
    const { theme } = options;

    expect(theme).toMatchObject({ defaultTheme: 'feralDim' });
    expect(Object.entries((theme as { themes: object }).themes)).toEqual([
      ['feralDim', feralDim],
      ['feralLight', feralLight],
      ['feralHighContrast', feralHighContrast],
    ]);
    expect(options).not.toHaveProperty('themes');
  });

  it('keeps a default theme given in the overrides', () => {
    const options = createFeralVuetifyOptions({
      themes: ['dark', 'dim'],
      theme: { defaultTheme: 'feralDim' },
    });

    expect(options.theme).toMatchObject({ defaultTheme: 'feralDim' });
  });

  it('throws on an empty list of themes', () => {
    expect(() => createFeralVuetifyOptions({ themes: [] })).toThrow(
      'createFeralVuetifyOptions: `themes` must contain one or more theme ids',
    );
  });

  it('throws on an id that is not a feral theme, naming it', () => {
    expect(() => createFeralVuetifyOptions({ themes: ['dark', 'dimm' as FeralThemeId] })).toThrow(
      'createFeralVuetifyOptions: "dimm" is not a feral theme. ' +
        'Use one of: light, dark, dim, high-contrast',
    );
  });

  it('describes each feral theme for the theme menu', () => {
    expect(
      Object.entries(feralThemes).map(([key, { id, name, title, icon, definition }]) => [
        key === id,
        name,
        title,
        icon,
        definition.dark,
      ]),
    ).toEqual([
      [true, 'feralLight', 'Light', 'mdi-white-balance-sunny', false],
      [true, 'feralDark', 'Dark', 'mdi-moon-waning-crescent', true],
      [true, 'feralDim', 'Dim', 'mdi-weather-night', true],
      [true, 'feralHighContrast', 'High contrast', 'mdi-contrast-circle', true],
    ]);
  });

  it('uses the mdi icon set', () => {
    expect(createFeralVuetifyOptions().icons).toEqual({
      defaultSet: 'mdi',
      aliases,
      sets: { mdi },
    });
  });

  it('merges overrides deeply, keeping what they do not name', () => {
    const options = createFeralVuetifyOptions({
      theme: {
        defaultTheme: 'feralLight',
        themes: { feralLight: { colors: { primary: '#123456' } } },
      },
    });

    expect(options.theme).toEqual({
      defaultTheme: 'feralLight',
      themes: {
        feralDark,
        feralLight: { dark: false, colors: { ...feralLight.colors, primary: '#123456' } },
      },
    });
    expect(options.icons).toEqual(createFeralVuetifyOptions().icons);
  });

  it('replaces non-object values, such as arrays, rather than merging them', () => {
    const variations = { colors: ['primary'], lighten: 1, darken: 1 };

    const options = createFeralVuetifyOptions({ theme: { variations } });

    expect(options.theme).toMatchObject({ variations });
  });

  it('does not change the exported themes when overridden', () => {
    createFeralVuetifyOptions({
      theme: { themes: { feralDark: { colors: { primary: '#000' } } } },
    });

    expect(feralDark.colors?.primary).toBe('#2196F3');
  });
});

describe('a Vuetify app built from the feral options', () => {
  const ThemeProbe = defineComponent({
    setup() {
      const theme = useTheme();
      return () => h('span', `${theme.name.value} ${String(theme.current.value.dark)}`);
    },
  });

  it('starts on the feral dark theme', () => {
    expect(mountWithVuetify(ThemeProbe).text()).toBe('feralDark true');
  });

  it('names the palette itself, so a Vuetify upgrade cannot change it', () => {
    const named = ['background', 'surface', 'primary', 'secondary', 'error', 'info', 'success'];

    expect(Object.keys(feralDark.colors ?? {})).toEqual(
      expect.arrayContaining([...named, 'warning']),
    );
    for (const theme of [feralLight, feralDim, feralHighContrast]) {
      expect(Object.keys(theme.colors ?? {})).toEqual(Object.keys(feralDark.colors ?? {}));
    }
  });

  it('gives each colour of the high-contrast theme a contrast of 7:1 or more on black', () => {
    const luminance = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((start) => {
        const value = parseInt(hex.slice(start, start + 2), 16) / 255;
        return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
    };
    const colors = feralHighContrast.colors ?? {};
    const accents = ['primary', 'secondary', 'error', 'info', 'success', 'warning'] as const;

    for (const name of accents) {
      expect((luminance(colors[name] as string) + 0.05) / 0.05, name).toBeGreaterThanOrEqual(7);
    }
  });

  it('matches Vuetify’s own dark theme today', () => {
    const wrapper = mountWithVuetify(
      defineComponent({
        setup() {
          const theme = useTheme();
          return () => h('span', String(theme.current.value.colors.primary));
        },
      }),
    );

    expect(wrapper.text()).toBe('#2196F3');
  });
});

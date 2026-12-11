import { flushPromises } from '@vue/test-utils';
import { h, nextTick } from 'vue';
import { VAppBar } from 'vuetify/components';
import { FrAppFrame, useToast } from '../../../src';
import { toastQueue } from '../../../src/utils/toast';
import { mountWithVuetify } from '../helpers/mount';

let mounted: ReturnType<typeof mountWithVuetify>[] = [];

function mountFrame(
  props: Record<string, unknown> = {},
  slots: Record<string, unknown> = {},
  vuetify: Record<string, unknown> = {},
) {
  const wrapper = mountWithVuetify(
    FrAppFrame as never,
    {
      props: { title: 'Feral', ...props },
      slots,
      attachTo: document.body,
    } as never,
    vuetify,
  );
  mounted.push(wrapper);
  const menu = () => wrapper.findComponent({ name: 'FrThemeMenu' });
  const themeName = () =>
    (wrapper.vm as unknown as { $vuetify: { theme: { name: string } } }).$vuetify.theme.name;
  return { wrapper, menu, themeName };
}

/** A stand-in for the device's colour scheme, which jsdom lacks */
function stubColorScheme(light: boolean) {
  const listeners = new Set<() => void>();
  const query = {
    matches: light,
    addEventListener: vi.fn((_: string, listener: () => void) => listeners.add(listener)),
    removeEventListener: vi.fn((_: string, listener: () => void) => listeners.delete(listener)),
  };
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => query),
  );
  return {
    query,
    change(toLight: boolean) {
      query.matches = toLight;
      listeners.forEach((listener) => listener());
    },
  };
}

describe('FrAppFrame', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
    localStorage.clear();
    toastQueue().value = [];
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    mounted.forEach((wrapper) => wrapper.unmount());
    mounted = [];
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  describe('frame', () => {
    it('renders the app with the logo and its name in the bar, and the view', () => {
      const { wrapper } = mountFrame(
        { subtitle: 'Authentication' },
        { default: () => h('p', 'Log in') },
      );

      expect(wrapper.find('.v-application.fr-app-frame').exists()).toBe(true);
      const bar = wrapper.find('.v-app-bar');
      expect(bar.find('.fr-app-frame__mark .fr-app-logo').exists()).toBe(true);
      expect(bar.find('.fr-app-frame__title').text()).toBe('Feral');
      expect(bar.find('.fr-app-frame__subtitle').text()).toBe('Authentication');
      expect(wrapper.find('#app-main').attributes('tabindex')).toBe('-1');
      expect(wrapper.find('#app-main').text()).toBe('Log in');
    });

    it('shows no subtitle when given none', () => {
      const { wrapper } = mountFrame();

      expect(wrapper.find('.fr-app-frame__subtitle').exists()).toBe(false);
    });

    it("has FrAppShell's bar: the page's colour, 72px, with a shadow once the page scrolls", () => {
      const { wrapper } = mountFrame();

      expect(wrapper.findComponent(VAppBar).props()).toMatchObject({
        color: 'background',
        height: 72,
        scrollBehavior: 'elevate',
        scrollThreshold: '1',
      });
      expect(wrapper.find('.v-app-bar').classes()).toEqual(
        expect.arrayContaining(['ps-4', 'pe-8']),
      );
    });

    it('pads the view at the sides from sm up, and not at all on a phone, as FrAppShell does', () => {
      const { wrapper } = mountFrame();

      expect(wrapper.find('.fr-app-frame__content').classes()).toEqual(
        expect.arrayContaining(['px-0', 'px-sm-8', 'pb-8', 'pt-0']),
      );
    });

    it('puts the toolbar slot at the end of the bar, after the theme menu', () => {
      const { wrapper } = mountFrame(
        { storagePrefix: 'auth' },
        { toolbar: () => h('a', { id: 'help', href: '/help' }, 'Help') },
      );

      const order = [
        ...wrapper.find('.v-app-bar').element.querySelectorAll('#help, button[aria-label="Theme"]'),
      ].map((element) => element.id || element.getAttribute('aria-label'));
      expect(order).toEqual(['Theme', 'help']);
    });

    it('focuses the view from its skip link', async () => {
      const { wrapper } = mountFrame();
      const skip = wrapper.find('a.fr-app-frame__skip-link');

      expect(skip.attributes('href')).toBe('#app-main');
      await skip.trigger('click');

      expect(document.activeElement).toBe(wrapper.find('#app-main').element);
    });

    it("shows the app's toasts", async () => {
      mountFrame();
      useToast().success('Logged out');
      await flushPromises();
      await nextTick();

      expect(document.querySelector('.v-snackbar__content')?.textContent).toBe('Logged out');
    });
  });

  describe('theme', () => {
    it('has no theme menu, and changes no theme, without a storage prefix', () => {
      localStorage.setItem('auth.theme', 'light');
      const { menu, themeName } = mountFrame({}, {}, { theme: { defaultTheme: 'feralDark' } });

      expect(menu().exists()).toBe(false);
      expect(themeName()).toBe('feralDark');
    });

    it('applies the theme the user picked last time, in FrAppShell or here', () => {
      localStorage.setItem('auth.theme', 'light');
      const { menu, themeName } = mountFrame({ storagePrefix: 'auth' });

      expect(menu().props('modelValue')).toBe('light');
      expect(themeName()).toBe('feralLight');
    });

    it('starts from the theme the app is in, changing nothing, until the user picks one', () => {
      const { menu, themeName } = mountFrame(
        { storagePrefix: 'auth' },
        {},
        { theme: { defaultTheme: 'feralLight' } },
      );

      expect(menu().props('modelValue')).toBe('light');
      expect(themeName()).toBe('feralLight');
      expect(localStorage.getItem('auth.theme')).toBeNull();
    });

    it('applies and keeps the theme picked from the menu, under the same key as FrAppShell', async () => {
      const { menu, themeName } = mountFrame({ storagePrefix: 'auth' });
      menu().vm.$emit('update:modelValue', 'light');
      await nextTick();

      expect(themeName()).toBe('feralLight');
      expect(menu().props('modelValue')).toBe('light');
      expect(localStorage.getItem('auth.theme')).toBe('light');
    });

    it("follows the device's colour scheme on system, and stops when unmounted", async () => {
      const scheme = stubColorScheme(true);
      const { wrapper, menu, themeName } = mountFrame({ storagePrefix: 'auth' });
      menu().vm.$emit('update:modelValue', 'system');
      await nextTick();

      expect(themeName()).toBe('feralLight');
      scheme.change(false);
      expect(themeName()).toBe('feralDark');

      wrapper.unmount();
      mounted = [];
      expect(scheme.query.removeEventListener).toHaveBeenCalledWith(
        'change',
        scheme.query.addEventListener.mock.calls[0]![1],
      );
    });
  });
});

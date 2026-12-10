import { h, nextTick } from 'vue';
import { VAppBar, VLayout, VMain, VNavigationDrawer } from 'vuetify/components';
import { FrOverlay } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

/** Puts a box on the window, as jsdom lays nothing out */
function placeAt(
  element: Element,
  box: { left: number; top: number; width: number; height: number },
) {
  element.getBoundingClientRect = () =>
    ({ ...box, right: box.left + box.width, bottom: box.top + box.height }) as DOMRect;
}

describe('FrOverlay', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('is a div marked fr-overlay, centred by default, holding its default slot', () => {
    const wrapper = mountWithVuetify(FrOverlay, {
      slots: { default: () => h('p', { class: 'stamp' }, 'Paid') },
    });

    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toEqual(['fr-overlay', 'fr-overlay--center']);
    expect(wrapper.find('.stamp').text()).toBe('Paid');
  });

  it.each(['bottom-end', 'bottom-start', 'top-end', 'top-start'] as const)(
    'puts its content in the %s corner',
    (location) => {
      const wrapper = mountWithVuetify(FrOverlay, { props: { location } });

      expect(wrapper.classes()).toContain(`fr-overlay--${location}`);
    },
  );

  it('rejects an unknown location', () => {
    mountWithVuetify(FrOverlay, { props: { location: 'middle' as 'center' } });

    expect(String(warn.mock.calls[0]?.[0])).toContain(
      'custom validator check failed for prop "location"',
    );
    warn.mockReset();
  });

  it.each(['backdrop', 'dimmed'])('shades the page with %s', (prop) => {
    const wrapper = mountWithVuetify(FrOverlay, { props: { [prop]: true } });

    expect(wrapper.classes()).toContain('fr-overlay--dimmed');
  });

  describe('clear-of-shell', () => {
    function mountInShell(clearOfShell: boolean) {
      return mountWithVuetify({
        render: () =>
          h(VLayout, () => [
            h(VAppBar, { height: 64 }),
            h(VNavigationDrawer, { width: 256, permanent: true }),
            h(VMain, () => h(FrOverlay, { clearOfShell }, () => 'Paid')),
          ]),
      });
    }

    it("keeps to the page, inside the shell's bar and drawer", async () => {
      const wrapper = mountInShell(true);
      await nextTick();

      const { style } = wrapper.get('.fr-overlay').element as HTMLElement;
      expect([style.top, style.right, style.bottom, style.left]).toEqual([
        '64px',
        '0px',
        '0px',
        '256px',
      ]);
    });

    it('covers the whole window without clear-of-shell', async () => {
      const wrapper = mountInShell(false);
      await nextTick();

      expect(wrapper.get('.fr-overlay').attributes('style')).toBeUndefined();
    });

    it('covers the whole window outside an app layout, without a warning', () => {
      const wrapper = mountWithVuetify(FrOverlay, { props: { clearOfShell: true } });

      expect(wrapper.attributes('style')).toBeUndefined();
    });
  });

  describe('fade-on-hover', () => {
    function mountFading(fadeOnHover: boolean) {
      const wrapper = mountWithVuetify(FrOverlay, {
        props: { fadeOnHover },
        slots: { default: () => h('p', { class: 'stamp' }, 'Paid') },
        attachTo: document.body,
      });
      placeAt(wrapper.get('.stamp').element, { left: 100, top: 100, width: 50, height: 20 });
      return wrapper;
    }

    function moveTo(clientX: number, clientY: number) {
      window.dispatchEvent(new MouseEvent('mousemove', { clientX, clientY }));
      return nextTick();
    }

    it('fades while the pointer is over its content, and comes back after', async () => {
      const wrapper = mountFading(true);

      await moveTo(120, 110);
      expect(wrapper.classes()).toContain('fr-overlay--faded');

      await moveTo(10, 10);
      expect(wrapper.classes()).not.toContain('fr-overlay--faded');
      wrapper.unmount();
    });

    it('stops watching the pointer once gone', async () => {
      const removed = vi.spyOn(window, 'removeEventListener');
      const wrapper = mountFading(true);

      wrapper.unmount();

      expect(removed).toHaveBeenCalledWith('mousemove', expect.any(Function));
      removed.mockRestore();
    });

    it('never fades without fade-on-hover', async () => {
      const wrapper = mountFading(false);

      await moveTo(120, 110);

      expect(wrapper.classes()).not.toContain('fr-overlay--faded');
      wrapper.unmount();
    });
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrOverlay, {
      attrs: { class: 'pa-6', 'data-test': 'overlay' },
    });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-overlay', 'pa-6']));
    expect(wrapper.attributes('data-test')).toBe('overlay');
  });
});

import { nextTick } from 'vue';
import { FrBackToTop, FrFab } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

/** Scrolls jsdom's window to y, telling listeners as a browser would */
function scrollWindow(y: number) {
  Object.defineProperty(window, 'scrollY', { value: y, configurable: true });
  window.dispatchEvent(new Event('scroll'));
}

/** Mounts it, then waits for the render that follows its first look at the scroll position */
async function mountTop(props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) {
  const wrapper = mountWithVuetify(FrBackToTop, { props, attrs, attachTo: document.body } as never);
  await nextTick();
  return wrapper;
}

describe('FrBackToTop', () => {
  let warn: ReturnType<typeof vi.spyOn>;
  let scrollTo: ReturnType<typeof vi.fn>;
  let reducedMotion = false;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
    scrollTo = vi.fn();
    window.scrollTo = scrollTo as unknown as typeof window.scrollTo;
    reducedMotion = false;
    window.matchMedia = vi.fn((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)' && reducedMotion,
    })) as unknown as typeof window.matchMedia;
    scrollWindow(0);
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    document.body.innerHTML = '';
  });

  it('is an arrow-up FrFab named "Back to top", marked fr-back-to-top, hidden at the top', async () => {
    const wrapper = await mountTop();
    const fab = wrapper.findComponent(FrFab);

    expect(fab.props()).toMatchObject({ icon: 'mdi-arrow-up', label: 'Back to top' });
    expect(fab.props('modelValue')).toBe(false);
    expect(wrapper.find('button').exists()).toBe(false);
  });

  it('shows once the page scrolls past 400px, and hides again above it', async () => {
    const wrapper = await mountTop();

    scrollWindow(400);
    await wrapper.vm.$nextTick();
    expect(wrapper.find('button').exists()).toBe(false);

    scrollWindow(401);
    await wrapper.vm.$nextTick();
    expect(wrapper.find('button.fr-back-to-top').attributes('aria-label')).toBe('Back to top');

    scrollWindow(10);
    await wrapper.vm.$nextTick();
    expect(wrapper.find('button').exists()).toBe(false);
  });

  it('shows at once when the page is already past its threshold', async () => {
    scrollWindow(150);

    expect((await mountTop({ threshold: 100 })).find('button').exists()).toBe(true);
  });

  it('takes its own label, and passes other attributes on to the button', async () => {
    scrollWindow(500);
    const wrapper = await mountTop(
      { label: 'Top of the list' },
      { id: 'top', location: 'bottom-start' },
    );
    const button = wrapper.find('button');

    expect(button.attributes('aria-label')).toBe('Top of the list');
    expect(button.attributes('id')).toBe('top');
    expect(button.classes()).toContain('fr-fab--bottom-start');
  });

  it("scrolls smoothly to the top, then focuses the page's main region", async () => {
    const main = document.createElement('main');
    document.body.append(main);
    scrollWindow(500);
    const wrapper = await mountTop();

    await wrapper.find('button').trigger('click');

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    expect(document.activeElement).toBe(main);
    expect(main.getAttribute('tabindex')).toBe('-1');

    // The tabindex is only there to take focus: it goes once focus moves on
    main.blur();
    expect(main.hasAttribute('tabindex')).toBe(false);
  });

  it("keeps a main region's own tabindex", async () => {
    const main = document.createElement('main');
    main.setAttribute('tabindex', '0');
    document.body.append(main);
    scrollWindow(500);
    const wrapper = await mountTop();

    await wrapper.find('button').trigger('click');
    main.blur();

    expect(main.getAttribute('tabindex')).toBe('0');
  });

  it('jumps without animation when the viewer prefers reduced motion', async () => {
    reducedMotion = true;
    scrollWindow(500);
    const wrapper = await mountTop();

    await wrapper.find('button').trigger('click');

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'auto' });
  });

  it('lets focus fall back to the page when there is no main region', async () => {
    scrollWindow(500);
    const wrapper = await mountTop();
    const button = wrapper.find('button');
    (button.element as HTMLButtonElement).focus();

    await button.trigger('click');

    expect(document.activeElement).toBe(document.body);
  });

  it('stops listening to the scroll once unmounted', async () => {
    const add = vi.spyOn(window, 'addEventListener');
    const remove = vi.spyOn(window, 'removeEventListener');
    const wrapper = await mountTop();
    const listener = add.mock.calls.find(([type]) => type === 'scroll')?.[1];

    wrapper.unmount();

    expect(listener).toBeTypeOf('function');
    expect(remove).toHaveBeenCalledWith('scroll', listener);
    add.mockRestore();
    remove.mockRestore();
  });
});

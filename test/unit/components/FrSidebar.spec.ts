import { h, nextTick } from 'vue';
import { FrSidebar } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

/** A stand-in ResizeObserver, since jsdom has none: resize() calls back as the browser would */
class FakeResizeObserver {
  static last: FakeResizeObserver | undefined;
  observed: Element[] = [];
  disconnected = false;

  constructor(private callback: ResizeObserverCallback) {
    FakeResizeObserver.last = this;
  }

  observe(element: Element) {
    this.observed.push(element);
  }

  disconnect() {
    this.disconnected = true;
  }

  resize() {
    this.callback([], this as unknown as ResizeObserver);
  }
}

const parts = {
  aside: () => h('nav', { class: 'menu' }, 'Menu'),
  default: () => h('div', { class: 'content' }, 'Content'),
};

/** Puts an element's top edge at a height, as the browser's layout would */
function placeAt(element: Element, top: number) {
  vi.spyOn(element, 'getBoundingClientRect').mockReturnValue({ top } as DOMRect);
}

describe('FrSidebar', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    vi.unstubAllGlobals();
    FakeResizeObserver.last = undefined;
  });

  it('puts the aside before the main content in a div marked fr-sidebar, 12px apart', () => {
    const wrapper = mountWithVuetify(FrSidebar, { slots: parts });

    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes().sort()).toEqual(['fr-sidebar', 'ga-3']);
    const [aside, main] = wrapper.findAll('.fr-sidebar > *');
    expect(aside!.element.tagName).toBe('DIV');
    expect(aside!.classes()).toEqual(['fr-sidebar__aside']);
    expect(aside!.find('.menu').text()).toBe('Menu');
    expect(main!.classes()).toEqual(['fr-sidebar__main']);
    expect(main!.find('.content').text()).toBe('Content');
  });

  it('is 240px wide by default, and not a landmark', () => {
    const wrapper = mountWithVuetify(FrSidebar, { slots: parts });
    const aside = wrapper.find('.fr-sidebar__aside');

    expect(aside.attributes('style')).toBe('flex-basis: 240px;');
    expect(aside.attributes('aria-label')).toBeUndefined();
  });

  it.each([
    [320, '320px'],
    ['320', '320px'],
    ['20rem', '20rem'],
  ])('takes its width from aside-width %j', (asideWidth, css) => {
    const wrapper = mountWithVuetify(FrSidebar, { props: { asideWidth }, slots: parts });

    expect(wrapper.find('.fr-sidebar__aside').attributes('style')).toBe(`flex-basis: ${css};`);
  });

  it('makes the aside a landmark named by aside-label', () => {
    const wrapper = mountWithVuetify(FrSidebar, {
      props: { asideLabel: 'Filters' },
      slots: parts,
    });
    const aside = wrapper.find('.fr-sidebar__aside');

    expect(aside.element.tagName).toBe('ASIDE');
    expect(aside.attributes('aria-label')).toBe('Filters');
  });

  it('holds only the main content without an aside', () => {
    const wrapper = mountWithVuetify(FrSidebar, {
      props: { fill: 'aside', sticky: true },
      slots: { default: parts.default },
    });

    expect(wrapper.find('.fr-sidebar__aside').exists()).toBe(false);
    expect(wrapper.find('.fr-sidebar__main .content').exists()).toBe(true);
    expect(wrapper.classes()).not.toContain('fr-sidebar--fill-aside');
  });

  it('puts the aside after the main content with side end', () => {
    const wrapper = mountWithVuetify(FrSidebar, { props: { side: 'end' }, slots: parts });

    expect(wrapper.classes()).toContain('fr-sidebar--end');
  });

  it.each(['both', 'main', 'aside'] as const)('shares out the height with fill %s', (fill) => {
    const wrapper = mountWithVuetify(FrSidebar, { props: { fill }, slots: parts });

    expect(wrapper.classes().filter((name) => name.startsWith('fr-sidebar--fill'))).toEqual([
      `fr-sidebar--fill-${fill}`,
    ]);
  });

  it('is not sticky, nor watches its size, by default', () => {
    vi.stubGlobal('ResizeObserver', FakeResizeObserver);
    const wrapper = mountWithVuetify(FrSidebar, { slots: parts });

    expect(FakeResizeObserver.last).toBeUndefined();
    expect(wrapper.find('.fr-sidebar__aside--sticky').exists()).toBe(false);
  });

  it.each([
    [true, '0px'],
    [64, '64px'],
  ])('keeps the aside in view with sticky %j, %s from the top', (sticky, top) => {
    vi.stubGlobal('ResizeObserver', FakeResizeObserver);
    const wrapper = mountWithVuetify(FrSidebar, { props: { sticky }, slots: parts });
    const aside = wrapper.find('.fr-sidebar__aside');

    expect(aside.classes()).toContain('fr-sidebar__aside--sticky');
    expect((aside.element as HTMLElement).style.top).toBe(top);
    expect(FakeResizeObserver.last!.observed).toEqual([wrapper.element]);
  });

  it('stops sticking while the aside sits above the main content, and sticks again beside it', async () => {
    vi.stubGlobal('ResizeObserver', FakeResizeObserver);
    const wrapper = mountWithVuetify(FrSidebar, { props: { sticky: 64 }, slots: parts });
    const aside = wrapper.find('.fr-sidebar__aside');
    const main = wrapper.find('.fr-sidebar__main');

    placeAt(aside.element, 100);
    placeAt(main.element, 260.4);
    FakeResizeObserver.last!.resize();
    await nextTick();

    expect(aside.classes()).not.toContain('fr-sidebar__aside--sticky');
    expect((aside.element as HTMLElement).style.top).toBe('');

    placeAt(main.element, 100.3);
    FakeResizeObserver.last!.resize();
    await nextTick();

    expect(aside.classes()).toContain('fr-sidebar__aside--sticky');
    expect((aside.element as HTMLElement).style.top).toBe('64px');
  });

  it('gives a fitted aside a height of its own while it sits above or below the main content', async () => {
    vi.stubGlobal('ResizeObserver', FakeResizeObserver);
    const wrapper = mountWithVuetify(FrSidebar, { props: { fill: 'aside' }, slots: parts });

    expect(wrapper.classes()).not.toContain('fr-sidebar--wrapped');

    placeAt(wrapper.find('.fr-sidebar__aside').element, 100);
    placeAt(wrapper.find('.fr-sidebar__main').element, 600);
    FakeResizeObserver.last!.resize();
    await nextTick();

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['fr-sidebar--fill-aside', 'fr-sidebar--wrapped']),
    );
  });

  it('stays sticky-less while it has no aside to measure', () => {
    vi.stubGlobal('ResizeObserver', FakeResizeObserver);
    const wrapper = mountWithVuetify(FrSidebar, {
      props: { sticky: true },
      slots: { default: parts.default },
    });

    FakeResizeObserver.last!.resize();

    expect(wrapper.find('.fr-sidebar__aside').exists()).toBe(false);
  });

  it('stops watching its size once unmounted', () => {
    vi.stubGlobal('ResizeObserver', FakeResizeObserver);
    const wrapper = mountWithVuetify(FrSidebar, { props: { sticky: true }, slots: parts });

    wrapper.unmount();

    expect(FakeResizeObserver.last!.disconnected).toBe(true);
  });

  it('sticks without watching its size where there is no ResizeObserver', () => {
    vi.stubGlobal('ResizeObserver', undefined);
    const wrapper = mountWithVuetify(FrSidebar, { props: { sticky: true }, slots: parts });

    expect(wrapper.find('.fr-sidebar__aside--sticky').exists()).toBe(true);
    wrapper.unmount();
  });

  it("passes through attributes, merging its classes with the caller's", () => {
    const wrapper = mountWithVuetify(FrSidebar, {
      slots: parts,
      attrs: { id: 'servers', class: 'mb-4' },
    });

    expect(wrapper.attributes('id')).toBe('servers');
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-sidebar', 'ga-3', 'mb-4']));
  });
});

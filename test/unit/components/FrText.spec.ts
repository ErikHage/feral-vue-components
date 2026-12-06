import { createMemoryHistory, createRouter } from 'vue-router';
import { FrText } from '../../../src';
import { TYPE_SCALE } from '../../../src/utils/type-scale';
import { mountWithVuetify } from '../helpers/mount';

type Wrapper = ReturnType<typeof mountWithVuetify>;

function mountText(props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) {
  return mountWithVuetify(FrText, { props, attrs, slots: { default: () => 'North bed' } });
}

/** An FrText in an app with a router, which has a /plots route */
async function mountRouted(props: Record<string, unknown>, attrs: Record<string, unknown> = {}) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: ['/', '/plots'].map((path) => ({ path, component: { render: () => null } })),
  });
  await router.push('/');
  const wrapper = mountWithVuetify(FrText, {
    props,
    attrs,
    slots: { default: () => 'North bed' },
    global: { plugins: [router] },
  });
  return { wrapper, router };
}

// What the style binding resolves to, read off the rendered vnode: jsdom's CSS parser drops
// -webkit-line-clamp
function textStyle(wrapper: Wrapper) {
  return wrapper.findComponent(FrText).vm.$.subTree.props!.style as
    Record<string, unknown> | undefined;
}

describe('FrText', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('is a body1 paragraph by default, holding its text, with no style', () => {
    const wrapper = mountText();

    expect(wrapper.element.tagName).toBe('P');
    expect(wrapper.text()).toBe('North bed');
    expect(wrapper.classes().sort()).toEqual(['fr-text', 'text-body-large']);
    expect(wrapper.attributes('style')).toBeUndefined();
    expect(wrapper.attributes('role')).toBeUndefined();
  });

  it.each(Object.entries(TYPE_SCALE))(
    'renders %s as its element, with its classes',
    (variant, step) => {
      const wrapper = mountText({ variant });

      expect(wrapper.element.tagName).toBe(step.tag.toUpperCase());
      expect(wrapper.classes().sort()).toEqual(
        ['fr-text', ...(step.style?.split(' ') ?? [])].sort(),
      );
    },
  );

  it("renders as the element as names, keeping the variant's classes", () => {
    const wrapper = mountText({ variant: 'h2', as: 'div' });

    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toContain('fr-text-h2');
  });

  it.each(['light', 'regular', 'medium', 'semibold', 'bold', 'black'])(
    'sets the weight %s',
    (weight) => {
      expect(mountText({ weight }).classes()).toContain(`font-weight-${weight}`);
    },
  );

  it.each([
    ['primary', 'text-primary'],
    ['danger', 'text-error'],
    ['contrast', 'text-white'],
    ['blue-grey', 'text-blue-grey'],
  ])('colours the text %s with %s', (color, name) => {
    expect(mountText({ color }).classes()).toContain(name);
  });

  it('gives neutral no colour', () => {
    const colours = mountText({ color: 'neutral' })
      .classes()
      .filter((name) => !['fr-text', 'text-body-large'].includes(name));

    expect(colours).toEqual([]);
  });

  it('mutes the text with muted, unless a colour takes its place', () => {
    expect(mountText({ muted: true }).classes()).toContain('text-medium-emphasis');
    expect(mountText({ muted: true, color: 'neutral' }).classes()).toContain(
      'text-medium-emphasis',
    );

    const coloured = mountText({ muted: true, color: 'success' });
    expect(coloured.classes()).toContain('text-success');
    expect(coloured.classes()).not.toContain('text-medium-emphasis');
  });

  it.each(['start', 'center', 'end'])('aligns the text %s', (align) => {
    expect(mountText({ align }).classes()).toContain(`text-${align}`);
  });

  it('truncates at the end with truncate, and at the start with truncate start', () => {
    const end = mountText({ truncate: true });
    const start = mountText({ truncate: 'start' });

    expect(end.classes()).toContain('text-truncate');
    expect(end.classes()).not.toContain('fr-text--truncate-start');
    expect(start.classes()).toEqual(
      expect.arrayContaining(['text-truncate', 'fr-text--truncate-start']),
    );
  });

  it('clamps the text to lines', () => {
    const wrapper = mountText({ lines: 2 });

    expect(wrapper.classes()).toContain('fr-text--clamped');
    expect(textStyle(wrapper)).toEqual({ WebkitLineClamp: 2 });
  });

  it('caps the width at max-width, in px', () => {
    const wrapper = mountText({ maxWidth: 0 });

    expect(textStyle(wrapper)).toEqual({ maxWidth: '0px' });
  });

  it.each([
    [{ variant: 'caption', truncate: true }, true],
    [{ variant: 'caption', maxWidth: 120 }, true],
    [{ as: 'a', truncate: 'start' }, true],
    [{ variant: 'caption' }, false],
    [{ truncate: true }, false],
    [{ variant: 'h3', maxWidth: 120 }, false],
  ])('makes an inline element a box to truncate or cap it: %j is %s', (props, box) => {
    expect(mountText(props).classes().includes('fr-text--box')).toBe(box);
  });

  it.each([
    ['uppercase', 'text-uppercase'],
    ['strike', 'text-decoration-line-through'],
    ['italic', 'font-italic'],
    ['monospace', 'fr-text--mono'],
    ['tabular', 'fr-text--tabular'],
    ['breakWords', 'text-break'],
    ['keepLines', 'text-pre-wrap'],
  ])('adds %s as %s', (prop, name) => {
    expect(mountText({ [prop]: true }).classes()).toContain(name);
  });

  it('makes a link that is not an a act as a button, clicking on Enter', async () => {
    const onClick = vi.fn();
    const wrapper = mountText({ link: true }, { onClick });

    expect(wrapper.classes()).toContain('fr-text--link');
    expect(wrapper.attributes('role')).toBe('button');
    expect(wrapper.attributes('tabindex')).toBe('0');

    await wrapper.trigger('keydown', { key: 'Enter' });
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("runs a caller's keydown listener as well as a link's own", async () => {
    const onKeydown = vi.fn();
    const wrapper = mountText({ link: true }, { onKeydown });

    await wrapper.trigger('keydown', { key: 'Enter' });
    expect(onKeydown).toHaveBeenCalledOnce();
  });

  it('leaves an a link as a link, styled as an anchor', () => {
    const wrapper = mountText({ as: 'a', link: true }, { href: '/plots' });

    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('/plots');
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-text--link', 'fr-text--anchor']));
    expect(wrapper.attributes('role')).toBeUndefined();
    expect(wrapper.attributes('tabindex')).toBeUndefined();
  });

  describe('with to', () => {
    it('renders the router link, an anchor that navigates without a reload', async () => {
      const { wrapper, router } = await mountRouted({ to: '/plots' });

      expect(wrapper.element.tagName).toBe('A');
      expect(wrapper.attributes('href')).toBe('/plots');
      expect(wrapper.text()).toBe('North bed');
      expect(wrapper.classes()).toEqual(
        expect.arrayContaining(['fr-text', 'text-body-large', 'fr-text--anchor']),
      );

      await wrapper.trigger('click');
      await router.isReady();
      await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/plots'));
    });

    it('wins over as, and does not act as a button with link', async () => {
      const { wrapper } = await mountRouted({ to: { path: '/plots' }, as: 'span', link: true });

      expect(wrapper.element.tagName).toBe('A');
      expect(wrapper.attributes('href')).toBe('/plots');
      expect(wrapper.attributes('role')).toBeUndefined();
    });

    it('makes the anchor a box to truncate it', async () => {
      const { wrapper } = await mountRouted({ to: '/plots', truncate: true });

      expect(wrapper.classes()).toContain('fr-text--box');
    });

    it("passes on the caller's attributes but not an href, warning that to wins", async () => {
      const { wrapper } = await mountRouted(
        { to: '/plots' },
        { href: '/elsewhere', class: 'mb-2', 'data-test': 'link' },
      );

      expect(wrapper.attributes('href')).toBe('/plots');
      expect(wrapper.attributes('data-test')).toBe('link');
      expect(wrapper.classes()).toEqual(expect.arrayContaining(['mb-2', 'fr-text--anchor']));
      expect(warn).toHaveBeenCalledOnce();
      expect(warn.mock.calls[0]![0]).toContain('both `to` and `href`');
      warn.mockClear();
    });

    it('renders plain text, warning, when the app has no router', () => {
      const wrapper = mountText({ to: '/plots' });

      expect(wrapper.element.tagName).toBe('P');
      expect(wrapper.attributes('href')).toBeUndefined();
      expect(wrapper.classes()).not.toContain('fr-text--anchor');
      expect(warn).toHaveBeenCalledOnce();
      expect(warn.mock.calls[0]![0]).toContain('no RouterLink');
      warn.mockClear();
    });
  });

  it("passes through attributes, merging its classes and style with the caller's", () => {
    const wrapper = mountText(
      { maxWidth: 240 },
      { class: 'mb-2', style: 'padding: 4px', 'data-test': 'name' },
    );

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-text', 'mb-2']));
    expect(wrapper.attributes('style')).toContain('max-width: 240px');
    expect(wrapper.attributes('style')).toContain('padding: 4px');
    expect(wrapper.attributes('data-test')).toBe('name');
  });
});

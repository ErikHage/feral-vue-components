import { h } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';
import { VCard } from 'vuetify/components';
import { FrTile } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

type Props = Record<string, unknown>;

function mountTile(props: Props = {}, attrs: Record<string, unknown> = {}) {
  return mountWithVuetify(FrTile, {
    props: { color: 'success', ...props },
    attrs,
    slots: { default: () => 'Build 41' },
  });
}

describe('FrTile', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    warn.mockRestore();
  });

  function warned() {
    return warn.mock.calls.map((call: unknown[]) => String(call[0]));
  }

  it('is a flat card in its colour, rounded, with medium padding and its content', () => {
    const wrapper = mountTile();
    const card = wrapper.findComponent(VCard);

    expect(card.props()).toMatchObject({ color: 'success', variant: 'flat', rounded: 'lg' });
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-tile', 'pa-3', 'bg-success']));
    expect(wrapper.classes()).not.toContain('fr-tile--interactive');
    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.attributes('role')).toBeUndefined();
    expect(wrapper.text()).toBe('Build 41');
    expect(warned()).toEqual([]);
  });

  it('draws danger in the theme error colour and neutral in no colour', () => {
    expect(mountTile({ color: 'danger' }).findComponent(VCard).props('color')).toBe('error');
    expect(mountTile({ color: 'neutral' }).findComponent(VCard).props('color')).toBeUndefined();
    expect(mountTile({ color: 'teal' }).findComponent(VCard).props('color')).toBe('teal');
  });

  it('warns of a colour that is not a tone, a hue or a registered colour', () => {
    mountTile({ color: 'chartreuse' });

    expect(warned().some((message: string) => message.includes('"color"'))).toBe(true);
  });

  it('is a pale tint when tonal', () => {
    const wrapper = mountTile({ variant: 'tonal' });

    expect(wrapper.findComponent(VCard).props('variant')).toBe('tonal');
    expect(warned()).toEqual([]);
  });

  it('warns of a variant that is not filled or tonal', () => {
    mountTile({ variant: 'outlined' });

    expect(warned().some((message: string) => message.includes('"variant"'))).toBe(true);
  });

  it.each([
    ['xx-small', 'fr-tile--small'],
    ['small', 'fr-tile--small'],
    ['none', undefined],
  ] as const)('takes padding %s', (padding, padded) => {
    const wrapper = mountTile({ padding });

    expect(wrapper.classes()).not.toContain('pa-3');
    if (padded) {
      expect(wrapper.classes()).toContain(padded);
    } else {
      expect(wrapper.classes()).not.toContain('fr-tile--small');
    }
  });

  it('takes x-small, or medium, its deprecated name, as 12px', () => {
    expect(mountTile({ padding: 'x-small' }).classes()).toContain('pa-3');
    expect(mountTile({ padding: 'medium' }).classes()).toContain('pa-3');
  });

  it('warns of a padding that is not on its scale', () => {
    mountTile({ padding: 'large' });

    expect(warned().some((message: string) => message.includes('"padding"'))).toBe(true);
  });

  it.each(['dimmed', 'dashed', 'striped', 'taped', 'wide', 'fill', 'grow'])(
    'is marked %s',
    (flag) => {
      const wrapper = mountTile({ [flag]: true });

      expect(wrapper.classes()).toContain(`fr-tile--${flag}`);
      expect(mountTile().classes()).not.toContain(`fr-tile--${flag}`);
    },
  );

  it('takes its share of the row as a percentage width', () => {
    expect(mountTile({ share: 40 }).attributes('style')).toContain('width: 40%');
    expect(mountTile().attributes('style')).toBeUndefined();
  });

  it('reads out what its colour means before its content', () => {
    const wrapper = mountTile({ statusLabel: 'Failed' });
    const label = wrapper.find('.d-sr-only');

    expect(label.text()).toBe('Failed');
    expect(wrapper.text()).toBe('FailedBuild 41');
    expect(mountTile().find('.d-sr-only').exists()).toBe(false);
  });

  it('is a link that opens in a new tab, safely, with href', () => {
    const wrapper = mountTile({ href: 'https://ci.example/41' });

    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes()).toMatchObject({
      href: 'https://ci.example/41',
      target: '_blank',
      rel: 'noopener noreferrer',
    });
    expect(wrapper.attributes('role')).toBeUndefined();
    expect(wrapper.classes()).toContain('fr-tile--interactive');
  });

  it('opens an href where target says, without rel outside a new tab', () => {
    const wrapper = mountTile({ href: '/builds/41', target: '_self' });

    expect(wrapper.attributes('target')).toBe('_self');
    expect(wrapper.attributes('rel')).toBeUndefined();
    expect(mountTile().attributes('target')).toBeUndefined();
  });

  it('is a router link with to, and navigates', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: ['/', '/builds'].map((path) => ({ path, component: { render: () => null } })),
    });
    await router.push('/');
    const wrapper = mountWithVuetify(FrTile, {
      props: { color: 'info', to: '/builds' },
      slots: { default: () => 'Builds' },
      global: { plugins: [router] },
    });

    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('/builds');
    expect(wrapper.attributes('target')).toBeUndefined();
    expect(wrapper.classes()).toContain('fr-tile--interactive');
    await wrapper.trigger('click');
    await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/builds'));
  });

  it('is a button when clicked, pressed by Enter or Space, keeping the caller keydown', async () => {
    const onClick = vi.fn();
    const onKeydown = vi.fn();
    const wrapper = mountTile({}, { onClick, onKeydown });

    expect(wrapper.attributes()).toMatchObject({ role: 'button', tabindex: '0' });
    expect(wrapper.classes()).toContain('fr-tile--interactive');
    await wrapper.trigger('keydown', { key: 'Enter' });
    await wrapper.trigger('keydown', { key: ' ' });

    expect(onClick).toHaveBeenCalledTimes(2);
    expect(onKeydown).toHaveBeenCalledTimes(2);
  });

  it('is a link, not a button, when it has an href and is clicked', () => {
    const wrapper = mountTile({ href: '/builds/41' }, { onClick: vi.fn() });

    expect(wrapper.attributes('role')).toBeUndefined();
    expect(wrapper.attributes('tabindex')).toBeUndefined();
  });

  it('passes other attributes on, with its own look winning', () => {
    const wrapper = mountTile({}, { id: 'build-41', class: 'my-tile', variant: 'outlined' });

    expect(wrapper.attributes('id')).toBe('build-41');
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['my-tile', 'fr-tile']));
    expect(wrapper.findComponent(VCard).props('variant')).toBe('flat');
  });

  it('holds richer content', () => {
    const wrapper = mountWithVuetify(FrTile, {
      props: { color: 'warning' },
      slots: { default: () => h('strong', 'Queued') },
    });

    expect(wrapper.find('strong').text()).toBe('Queued');
  });
});

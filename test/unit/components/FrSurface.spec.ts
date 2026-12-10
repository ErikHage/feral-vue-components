import { h } from 'vue';
import { VSheet } from 'vuetify/components';
import { FrSurface } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrSurface', () => {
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

  it('renders one VSheet, marked fr-surface, rounded, its content inside', () => {
    const wrapper = mountWithVuetify(FrSurface, { slots: { default: () => 'Tomatoes' } });

    expect(wrapper.findAllComponents(VSheet)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-sheet', 'fr-surface', 'rounded-lg']),
    );
    expect(wrapper.text()).toBe('Tomatoes');
    expect(warned()).toEqual([]);
  });

  it.each([
    [undefined, 'pa-6'],
    ['x-small', 'pa-3'],
    ['small', 'pa-4'],
    ['medium', 'pa-6'],
    ['large', 'pa-8'],
    ['none', undefined],
  ] as const)('with padding %s, is inset by %s', (padding, inset) => {
    const wrapper = mountWithVuetify(FrSurface, { props: { padding } });
    const insets = wrapper.classes().filter((name) => /^pa-\d$/.test(name));

    expect(insets).toEqual(inset ? [inset] : []);
    expect(wrapper.attributes('padding')).toBeUndefined();
  });

  it('warns of a padding it does not know', () => {
    // @ts-expect-error not one of the paddings
    mountWithVuetify(FrSurface, { props: { padding: 'default' } });

    expect(warned().some((message: string) => message.includes('"padding"'))).toBe(true);
  });

  it('has no shadow, border or colour of its own unless asked', () => {
    const wrapper = mountWithVuetify(FrSurface);

    expect(wrapper.classes().some((name) => name.startsWith('elevation-'))).toBe(false);
    expect(wrapper.findComponent(VSheet).props('border')).toBeUndefined();
    expect(wrapper.classes().some((name) => name.startsWith('bg-'))).toBe(false);
  });

  it('is bordered, raised (2) or floating (12) when asked; floating wins over raised', () => {
    const bordered = mountWithVuetify(FrSurface, { props: { bordered: true } });

    expect(bordered.findComponent(VSheet).props('border')).toBe(true);
    expect(mountWithVuetify(FrSurface, { props: { raised: true } }).classes()).toContain(
      'elevation-2',
    );
    const both = mountWithVuetify(FrSurface, { props: { raised: true, floating: true } });

    expect(both.classes()).toContain('elevation-12');
    expect(both.classes()).not.toContain('elevation-2');
  });

  it('keeps its own look over the caller’s attributes', () => {
    const wrapper = mountWithVuetify(FrSurface, { attrs: { elevation: 8, border: true } });

    expect(wrapper.classes()).not.toContain('elevation-8');
    expect(wrapper.findComponent(VSheet).props('border')).toBeUndefined();
  });

  it('passes the caller’s other attributes on, such as an id and a height', () => {
    const wrapper = mountWithVuetify(FrSurface, { attrs: { id: 'plants', height: '30vh' } });

    expect(wrapper.attributes('id')).toBe('plants');
    expect(wrapper.attributes('style')).toContain('height: 30vh');
  });

  it.each([
    ['success', 'bg-success'],
    ['danger', 'bg-error'],
    ['green', 'bg-green'],
  ])('takes color %s as its background (%s)', (color, background) => {
    expect(mountWithVuetify(FrSurface, { props: { color } }).classes()).toContain(background);
  });

  it('warns of a colour that is neither a tone nor a hue', () => {
    mountWithVuetify(FrSurface, { props: { color: 'chartreuse' } });

    expect(warned().some((message: string) => message.includes('"color"'))).toBe(true);
  });

  it('is a pale tint of its colour, its text in the colour, when tonal', () => {
    const wrapper = mountWithVuetify(FrSurface, { props: { tonal: true, color: 'success' } });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['fr-surface--tonal', 'text-success']),
    );
    expect(wrapper.classes()).not.toContain('bg-success');
    expect(mountWithVuetify(FrSurface, { props: { tonal: true } }).classes()).toContain(
      'fr-surface--tonal',
    );
  });

  it('has no background when transparent, even with a colour', () => {
    const wrapper = mountWithVuetify(FrSurface, { props: { transparent: true, color: 'success' } });

    expect(wrapper.classes()).toContain('bg-transparent');
    expect(wrapper.classes()).not.toContain('bg-success');
  });

  it('draws an accent stripe down its start edge in the accent’s colour', () => {
    const wrapper = mountWithVuetify(FrSurface, {
      props: { accent: 'danger' },
      slots: { default: () => h('p', 'Failures') },
    });

    expect(wrapper.classes()).toContain('fr-surface--accented');
    expect(wrapper.find('.fr-surface__accent').classes()).toContain('text-error');
    expect(wrapper.find('.fr-surface__accent + p').text()).toBe('Failures');
  });

  it('has no accent stripe unless asked, nor for neutral, which has no colour', () => {
    expect(mountWithVuetify(FrSurface).find('.fr-surface__accent').exists()).toBe(false);
    const neutral = mountWithVuetify(FrSurface, { props: { accent: 'neutral' } });

    expect(neutral.find('.fr-surface__accent').exists()).toBe(false);
    expect(neutral.classes()).not.toContain('fr-surface--accented');
  });

  it.each(['sticky', 'pinned'])('sticks to the bottom with %s="bottom"', (prop) => {
    expect(mountWithVuetify(FrSurface, { props: { [prop]: 'bottom' } }).classes()).toContain(
      'fr-surface--sticky-bottom',
    );
    expect(mountWithVuetify(FrSurface).classes()).not.toContain('fr-surface--sticky-bottom');
  });

  it('warns of a place to pin it that it does not know', () => {
    // @ts-expect-error only bottom
    mountWithVuetify(FrSurface, { props: { pinned: 'top' } });

    expect(warned().some((message: string) => message.includes('"pinned"'))).toBe(true);
  });

  it('is a region named by its label', () => {
    const wrapper = mountWithVuetify(FrSurface, { props: { label: 'Filters' } });

    expect(wrapper.attributes('role')).toBe('region');
    expect(wrapper.attributes('aria-label')).toBe('Filters');
    expect(wrapper.attributes('label')).toBeUndefined();
  });

  it('keeps the caller’s own role and name when it has no label', () => {
    const plain = mountWithVuetify(FrSurface);
    const named = mountWithVuetify(FrSurface, {
      attrs: { role: 'group', 'aria-label': 'Totals' },
    });

    expect(plain.attributes('role')).toBeUndefined();
    expect(plain.attributes('aria-label')).toBeUndefined();
    expect(named.attributes('role')).toBe('group');
    expect(named.attributes('aria-label')).toBe('Totals');
  });
});

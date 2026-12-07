import { h } from 'vue';
import { VContainer } from 'vuetify/components';
import { FrCol, FrContainer, FrRow } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrContainer', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VContainer, marked fr-container', () => {
    const wrapper = mountWithVuetify(FrContainer);

    expect(wrapper.findAllComponents(VContainer)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-container', 'fr-container']));
  });

  it('renders the default slot as its content', () => {
    const wrapper = mountWithVuetify(FrContainer, {
      slots: { default: () => h('p', { class: 'body' }, 'Plantings') },
    });

    expect(wrapper.find('.fr-container > .body').text()).toBe('Plantings');
  });

  it('is fluid by default, so a page fills the width, with no style of its own', () => {
    const wrapper = mountWithVuetify(FrContainer);

    expect(wrapper.classes()).toContain('v-container--fluid');
    expect(wrapper.classes()).not.toContain('d-flex');
    expect(wrapper.attributes('style')).toBeUndefined();
  });

  it('keeps Vuetify\'s width for the screen given :fluid="false"', () => {
    const wrapper = mountWithVuetify(FrContainer, { props: { fluid: false } });

    expect(wrapper.classes()).not.toContain('v-container--fluid');
  });

  it.each([
    [600, '600px'],
    ['600', '600px'],
    ['40rem', '40rem'],
  ])('centres at no wider than a max-width of %s, fluid up to it', (maxWidth, css) => {
    const wrapper = mountWithVuetify(FrContainer, { props: { maxWidth, fluid: false } });

    expect((wrapper.element as HTMLElement).style.maxWidth).toBe(css);
    expect(wrapper.classes()).toContain('v-container--fluid');
  });

  it('fills the window below the app bar, its content centred down it', () => {
    const wrapper = mountWithVuetify(FrContainer, { props: { fillHeight: true } });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['d-flex', 'flex-column', 'justify-center']),
    );
    expect(wrapper.attributes('style')).toContain(
      'min-height: calc(100dvh - var(--v-layout-top, 0px) - var(--v-layout-bottom, 0px))',
    );
  });

  it('holds an FrRow of FrCols', () => {
    const wrapper = mountWithVuetify(FrContainer, {
      slots: { default: () => h(FrRow, () => [h(FrCol, () => 'A'), h(FrCol, () => 'B')]) },
    });

    expect(wrapper.findAll('.fr-container > .fr-row > .fr-col').map((c) => c.text())).toEqual([
      'A',
      'B',
    ]);
  });

  it("passes through attributes and classes, but its look wins over the caller's", () => {
    const wrapper = mountWithVuetify(FrContainer, {
      attrs: { class: 'text-center', 'data-test': 'page', id: 'plot', tag: 'main' },
    });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-container', 'fr-container', 'text-center']),
    );
    expect(wrapper.attributes()).toMatchObject({ 'data-test': 'page', id: 'plot' });
    expect(wrapper.element.tagName).toBe('MAIN');
  });
});

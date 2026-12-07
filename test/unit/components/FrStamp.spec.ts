import { h } from 'vue';
import { VImg } from 'vuetify/components';
import { FrImage, FrStamp } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const chart = { src: '/wallboard.png', alt: 'Wallboard' };

describe('FrStamp', () => {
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

  it('alone, is one span holding its text, danger by default', () => {
    const wrapper = mountWithVuetify(FrStamp, { props: { text: 'Embargo' } });

    expect(wrapper.element.tagName).toBe('SPAN');
    expect(wrapper.classes()).toEqual(['fr-stamp', 'fr-stamp__mark', 'fr-stamp__mark--danger']);
    expect(wrapper.text()).toBe('Embargo');
    expect(wrapper.findComponent(FrImage).exists()).toBe(false);
    expect(warned()).toEqual([]);
  });

  it.each(['warning', 'success', 'info'] as const)('takes color %s', (color) => {
    const wrapper = mountWithVuetify(FrStamp, { props: { text: 'Done', color } });

    expect(wrapper.classes()).toContain(`fr-stamp__mark--${color}`);
    expect(wrapper.classes()).not.toContain('fr-stamp__mark--danger');
  });

  it('warns of a colour that is not one of its four tones', () => {
    // @ts-expect-error a hue is not one of the stamp's colours
    mountWithVuetify(FrStamp, { props: { text: 'Done', color: 'green' } });

    expect(warned().some((message: string) => message.includes('"color"'))).toBe(true);
  });

  it('takes its words from the default slot in place of text', () => {
    const wrapper = mountWithVuetify(FrStamp, {
      props: { text: 'Embargo' },
      slots: { default: () => h('abbr', { title: 'Not for release' }, 'NFR') },
    });

    expect(wrapper.find('abbr').text()).toBe('NFR');
    expect(wrapper.text()).toBe('NFR');
  });

  it('renders nothing with no words and no picture', () => {
    const wrapper = mountWithVuetify(FrStamp);

    expect(wrapper.find('.fr-stamp').exists()).toBe(false);
    expect(wrapper.text()).toBe('');
  });

  it('keeps its own class over the caller’s and passes their other attributes on', () => {
    const wrapper = mountWithVuetify(FrStamp, {
      props: { text: 'Embargo' },
      attrs: { id: 'embargo', class: 'mt-4' },
    });

    expect(wrapper.attributes('id')).toBe('embargo');
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['mt-4', 'fr-stamp']));
  });

  it('over a picture, draws it as an FrImage with the stamp after it in one frame', () => {
    const wrapper = mountWithVuetify(FrStamp, {
      props: { text: 'Embargo', ...chart },
      attrs: { id: 'board' },
    });

    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toEqual(['fr-stamp', 'fr-stamp--over']);
    expect(wrapper.attributes('id')).toBe('board');
    const image = wrapper.findComponent(FrImage);

    expect(image.props()).toEqual({ src: '/wallboard.png', alt: 'Wallboard', width: undefined });
    expect(image.classes()).toContain('fr-stamp__image');
    expect(wrapper.find('.fr-image + .fr-stamp__mark').text()).toBe('Embargo');
    expect(wrapper.attributes('style')).toBeUndefined();
    expect(warned()).toEqual([]);
  });

  it.each([
    [320, '320px'],
    ['20rem', '20rem'],
  ])('holds the picture to width %s', (width, maxWidth) => {
    const wrapper = mountWithVuetify(FrStamp, { props: { text: 'Embargo', ...chart, width } });

    expect(wrapper.attributes('style')).toBe(`max-width: ${maxWidth};`);
    expect(wrapper.findComponent(VImg).props('maxWidth')).toBe('100%');
  });

  it('over a picture with no words, shows the bare picture', () => {
    const wrapper = mountWithVuetify(FrStamp, { props: chart });

    expect(wrapper.findComponent(FrImage).exists()).toBe(true);
    expect(wrapper.find('.fr-stamp__mark').exists()).toBe(false);
  });

  it('leaves FrImage to warn of a picture with no alt', () => {
    mountWithVuetify(FrStamp, { props: { text: 'Embargo', src: '/wallboard.png' } });

    expect(warned().some((message: string) => message.includes('"alt"'))).toBe(true);
  });
});

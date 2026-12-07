import { VImg } from 'vuetify/components';
import { FrImage } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

// eager: jsdom has no IntersectionObserver, so a lazy VImg would never load its image
const logo = { src: '/logo.png', alt: 'Logo' };
const eager = { eager: true };

describe('FrImage', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VImg, marked fr-image', () => {
    const wrapper = mountWithVuetify(FrImage, { props: logo, attrs: eager });

    expect(wrapper.findAllComponents(VImg)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-img', 'fr-image']));
  });

  it('renders the image from src, with its alt text', () => {
    const img = mountWithVuetify(FrImage, { props: logo, attrs: eager }).find('img');

    expect(img.attributes()).toMatchObject({ src: '/logo.png', alt: 'Logo' });
  });

  it('shows the whole image, filling the width it is given', () => {
    const wrapper = mountWithVuetify(FrImage, { props: logo, attrs: eager });

    expect(wrapper.find('img').classes()).toContain('v-img__img--contain');
    expect(wrapper.attributes('style')).toContain('max-width: 100%');
    expect(wrapper.attributes('style')).not.toMatch(/(^|[^-])width/);
  });

  it.each([
    [250, '250px'],
    ['250', '250px'],
    ['20rem', '20rem'],
  ])('grows no wider than width %j, and has no fixed width', (width, css) => {
    const wrapper = mountWithVuetify(FrImage, { props: { ...logo, width }, attrs: eager });

    expect(wrapper.attributes('style')).toContain(`max-width: ${css}`);
    expect(wrapper.attributes('style')).not.toMatch(/(^|[^-])width/);
  });

  it('keeps its own width whatever VImg props the caller passes', () => {
    const wrapper = mountWithVuetify(FrImage, {
      props: { ...logo, width: 250 },
      attrs: { ...eager, maxWidth: 500, src: '/other.png' },
    });

    expect(wrapper.attributes('style')).toContain('max-width: 250px');
    expect(wrapper.find('img').attributes('src')).toBe('/logo.png');
  });

  it('reports a click', async () => {
    const onClick = vi.fn();
    const wrapper = mountWithVuetify(FrImage, { props: logo, attrs: { ...eager, onClick } });

    await wrapper.trigger('click');

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrImage, {
      props: logo,
      attrs: { ...eager, class: 'mx-auto', 'data-test': 'logo' },
    });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-img', 'fr-image', 'mx-auto']));
    expect(wrapper.attributes('data-test')).toBe('logo');
  });
});

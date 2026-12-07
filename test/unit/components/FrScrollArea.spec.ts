import { h } from 'vue';
import { FrScrollArea } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrScrollArea', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('holds its slot in a div marked fr-scroll-area, with no height of its own', () => {
    const wrapper = mountWithVuetify(FrScrollArea, {
      slots: { default: () => h('pre', { class: 'payload' }, '{}') },
    });

    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toEqual(['fr-scroll-area']);
    expect(wrapper.attributes('style')).toBeUndefined();
    expect(wrapper.find('.payload').exists()).toBe(true);
  });

  it.each([
    [320, '320px'],
    ['320', '320px'],
    ['70vh', '70vh'],
  ])('grows no taller than a max-height of %j', (maxHeight, css) => {
    const wrapper = mountWithVuetify(FrScrollArea, { props: { maxHeight } });

    expect((wrapper.element as HTMLElement).style.maxHeight).toBe(css);
    expect((wrapper.element as HTMLElement).style.height).toBe('');
  });

  it.each([
    [480, '480px'],
    ['50vh', '50vh'],
  ])('is %j tall, whatever it holds', (height, css) => {
    const wrapper = mountWithVuetify(FrScrollArea, { props: { height } });

    expect((wrapper.element as HTMLElement).style.height).toBe(css);
  });

  it('is not a region, nor in the tab order, without a label', () => {
    const wrapper = mountWithVuetify(FrScrollArea);

    expect(wrapper.attributes('role')).toBeUndefined();
    expect(wrapper.attributes('tabindex')).toBeUndefined();
    expect(wrapper.attributes('aria-label')).toBeUndefined();
  });

  it('is a region in the tab order, named by its label', () => {
    const wrapper = mountWithVuetify(FrScrollArea, { props: { label: 'Payload' } });

    expect(wrapper.attributes()).toMatchObject({
      role: 'region',
      'aria-label': 'Payload',
      tabindex: '0',
    });
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrScrollArea, {
      props: { maxHeight: 200 },
      attrs: { id: 'log', class: 'pa-2', style: 'border: 1px solid;' },
    });

    expect(wrapper.attributes('id')).toBe('log');
    expect(wrapper.classes()).toEqual(['fr-scroll-area', 'pa-2']);
    expect(wrapper.attributes('style')).toContain('max-height: 200px');
    expect(wrapper.attributes('style')).toContain('border: 1px solid');
  });
});

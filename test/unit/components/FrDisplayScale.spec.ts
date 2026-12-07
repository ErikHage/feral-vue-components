import { h } from 'vue';
import { FrDisplayScale } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrDisplayScale', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('is a div marked fr-display-scale, large by default, holding its default slot', () => {
    const wrapper = mountWithVuetify(FrDisplayScale, {
      slots: { default: () => h('p', { class: 'body' }, 'Beds') },
    });

    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toEqual(['fr-display-scale', 'fr-display-scale--large']);
    expect(wrapper.find('.body').text()).toBe('Beds');
  });

  it('takes size large', () => {
    const wrapper = mountWithVuetify(FrDisplayScale, { props: { size: 'large' } });

    expect(wrapper.classes()).toContain('fr-display-scale--large');
  });

  it('warns about a size it does not know', () => {
    mountWithVuetify(FrDisplayScale, { props: { size: 'huge' as never } });

    expect(String(warn.mock.calls[0]?.[0])).toContain('Invalid prop');
    warn.mockClear();
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrDisplayScale, {
      attrs: { class: 'pa-4', id: 'wallboard' },
    });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-display-scale', 'pa-4']));
    expect(wrapper.attributes('id')).toBe('wallboard');
  });
});

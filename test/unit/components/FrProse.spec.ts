import { h } from 'vue';
import { FrProse } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrProse', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('holds its slot in a div marked fr-prose, at body2 size', () => {
    const wrapper = mountWithVuetify(FrProse, {
      slots: { default: () => [h('h2', 'Planting'), h('p', 'Water well.')] },
    });

    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toEqual(['fr-prose', 'text-body-medium']);
    expect(wrapper.find('h2').text()).toBe('Planting');
    expect(wrapper.find('p').text()).toBe('Water well.');
  });

  it('takes body1 size', () => {
    const wrapper = mountWithVuetify(FrProse, { props: { variant: 'body1' } });

    expect(wrapper.classes()).toEqual(['fr-prose', 'text-body-large']);
  });

  it('rejects any other variant', () => {
    const validator = (
      FrProse as unknown as { props: { variant: { validator: (v: string) => boolean } } }
    ).props.variant.validator;

    expect(validator('body1')).toBe(true);
    expect(validator('caption')).toBe(false);
  });

  it('shows html as given, in place of the slot', () => {
    const wrapper = mountWithVuetify(FrProse, {
      props: { html: '<ol><li>Dig</li><li>Sow</li></ol>', variant: 'body1' },
      slots: { default: () => h('p', 'Ignored') },
    });

    expect(wrapper.classes()).toEqual(['fr-prose', 'text-body-large']);
    expect(wrapper.findAll('li').map((item) => item.text())).toEqual(['Dig', 'Sow']);
    expect(wrapper.text()).not.toContain('Ignored');
  });

  it('shows empty html as nothing, not the slot', () => {
    const wrapper = mountWithVuetify(FrProse, {
      props: { html: '' },
      slots: { default: () => h('p', 'Ignored') },
    });

    expect(wrapper.html()).toBe('<div class="fr-prose text-body-medium"></div>');
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrProse, { attrs: { id: 'help', class: 'mb-4' } });

    expect(wrapper.attributes('id')).toBe('help');
    expect(wrapper.classes()).toEqual(['fr-prose', 'text-body-medium', 'mb-4']);
  });
});

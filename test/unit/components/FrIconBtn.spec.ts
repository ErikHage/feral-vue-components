import { VBtn } from 'vuetify/components';
import { FrIconBtn } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const edit = { icon: 'mdi-pencil', label: 'Edit Tomato' };

describe('FrIconBtn', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VBtn, marked fr-icon-btn, showing the icon', () => {
    const wrapper = mountWithVuetify(FrIconBtn, { props: edit });

    expect(wrapper.findAllComponents(VBtn)).toHaveLength(1);
    expect(wrapper.element.tagName).toBe('BUTTON');
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-btn', 'v-btn--icon', 'fr-icon-btn']),
    );
    expect(wrapper.find('.v-icon').classes()).toContain('mdi-pencil');
  });

  it('is named by its label, for screen readers', () => {
    const wrapper = mountWithVuetify(FrIconBtn, { props: edit });

    expect(wrapper.attributes('aria-label')).toBe('Edit Tomato');
    expect(wrapper.text()).toBe('');
  });

  it("is small, text and neutral, with FrBtn's corners", () => {
    const btn = mountWithVuetify(FrIconBtn, { props: edit }).findComponent(VBtn);

    expect(btn.props()).toMatchObject({ variant: 'text', size: 'small', rounded: 'lg' });
    expect(btn.props('color')).toBeUndefined();
    expect(btn.classes()).toContain('fr-btn');
  });

  it('takes a colour and a size', () => {
    const btn = mountWithVuetify(FrIconBtn, {
      props: { ...edit, color: 'danger', size: 'large' },
    }).findComponent(VBtn);

    expect(btn.props()).toMatchObject({ color: 'error', size: 'large' });
  });

  it('stays a text button whatever variant the caller passes', () => {
    const btn = mountWithVuetify(FrIconBtn, {
      props: edit,
      attrs: { variant: 'tonal' },
    }).findComponent(VBtn);

    expect(btn.props('variant')).toBe('text');
  });

  it('emits click to the caller, and not when disabled', async () => {
    const onClick = vi.fn();
    const wrapper = mountWithVuetify(FrIconBtn, { props: edit, attrs: { onClick } });

    await wrapper.trigger('click');
    expect(onClick).toHaveBeenCalledTimes(1);

    await wrapper.setProps({ disabled: true });
    await wrapper.trigger('click');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrIconBtn, {
      props: edit,
      attrs: { class: 'edit', 'data-test': 'edit' },
    });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-icon-btn', 'edit']));
    expect(wrapper.attributes('data-test')).toBe('edit');
  });
});

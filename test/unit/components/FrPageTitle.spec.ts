import { h } from 'vue';
import { FrBtn, FrPageTitle } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrPageTitle', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('shows the title in an h1, in a row marked fr-page-title', () => {
    const wrapper = mountWithVuetify(FrPageTitle, { props: { title: 'Manage Plants' } });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['fr-page-title', 'd-flex', 'align-center', 'flex-wrap']),
    );
    expect(wrapper.find('h1.fr-page-title__title').text()).toBe('Manage Plants');
  });

  it('uses the element given by tag', () => {
    const wrapper = mountWithVuetify(FrPageTitle, { props: { title: 'Plants', tag: 'h2' } });

    expect(wrapper.find('h2.fr-page-title__title').text()).toBe('Plants');
    expect(wrapper.find('h1').exists()).toBe(false);
  });

  it('shows no subtitle without one, the title alone in the row', () => {
    const wrapper = mountWithVuetify(FrPageTitle, { props: { title: 'Plants' } });

    expect(wrapper.find('.fr-page-title__subtitle').exists()).toBe(false);
    expect(wrapper.find('.fr-page-title__heading').exists()).toBe(false);
    expect(wrapper.element.firstElementChild?.tagName).toBe('H1');
  });

  it('stacks the subtitle under the title, quieter, with the actions beside both', () => {
    const wrapper = mountWithVuetify(FrPageTitle, {
      props: { title: 'Tomato', subtitle: 'Vegetable / Nightshade' },
      slots: { actions: () => h(FrBtn, { class: 'edit' }, () => 'Edit') },
    });
    const heading = wrapper.find('.fr-page-title > .fr-page-title__heading');
    const subtitle = heading.find('h1 + p.fr-page-title__subtitle');

    expect(heading.find('h1.fr-page-title__title').text()).toBe('Tomato');
    expect(subtitle.text()).toBe('Vegetable / Nightshade');
    expect(subtitle.classes()).toEqual(
      expect.arrayContaining(['text-body-medium', 'text-medium-emphasis']),
    );
    expect(heading.element.nextElementSibling?.classList).toContain('fr-page-title__actions');
  });

  it('takes the subtitle from its slot over the prop', () => {
    const wrapper = mountWithVuetify(FrPageTitle, {
      props: { title: 'Tomato', subtitle: 'Prop' },
      slots: { subtitle: () => h('a', { href: '#/plants' }, 'Vegetable') },
    });

    expect(wrapper.find('.fr-page-title__subtitle a').text()).toBe('Vegetable');
    expect(wrapper.find('.fr-page-title__subtitle').text()).toBe('Vegetable');
  });

  it('puts the actions on the right, wrapping, and only when given', () => {
    const bare = mountWithVuetify(FrPageTitle, { props: { title: 'Plants' } });
    expect(bare.find('.fr-page-title__actions').exists()).toBe(false);

    const wrapper = mountWithVuetify(FrPageTitle, {
      props: { title: 'Plants' },
      slots: { actions: () => h(FrBtn, { class: 'add' }, () => 'Add') },
    });
    const actions = wrapper.find('.fr-page-title__actions');

    expect(actions.classes()).toEqual(expect.arrayContaining(['ms-auto', 'flex-wrap']));
    expect(actions.find('.add').text()).toBe('Add');
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrPageTitle, {
      props: { title: 'Plants' },
      attrs: { class: 'mb-2', 'data-test': 'title' },
    });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-page-title', 'mb-2']));
    expect(wrapper.attributes('data-test')).toBe('title');
  });
});

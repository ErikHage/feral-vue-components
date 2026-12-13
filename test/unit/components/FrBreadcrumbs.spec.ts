import { h } from 'vue';
import { VBreadcrumbs, VBreadcrumbsItem } from 'vuetify/components';
import { FrBreadcrumbs, type FrBreadcrumbItem } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const items: FrBreadcrumbItem[] = [
  { title: 'Garden', href: '/garden' },
  { title: 'Plants', href: '/garden/plants' },
  { title: 'Tomato' },
];

function mountTrail(
  trail: readonly FrBreadcrumbItem[] = items,
  attrs: Record<string, unknown> = {},
) {
  return mountWithVuetify(FrBreadcrumbs, { props: { items: trail }, attrs } as never);
}

describe('FrBreadcrumbs', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('is a nav landmark named Breadcrumb, marked fr-breadcrumbs, around one VBreadcrumbs', () => {
    const wrapper = mountTrail();

    expect(wrapper.element.tagName).toBe('NAV');
    expect(wrapper.attributes('aria-label')).toBe('Breadcrumb');
    expect(wrapper.classes()).toContain('fr-breadcrumbs');
    expect(wrapper.findAllComponents(VBreadcrumbs)).toHaveLength(1);
  });

  it('marks each crumb fr-breadcrumbs__item, the current page too', () => {
    const crumbs = mountTrail().findAll('.fr-breadcrumbs__item');

    expect(crumbs.map((crumb) => crumb.text())).toEqual(items.map((item) => item.title));
  });

  it('is compact, in the body type at medium weight, whatever the caller passes', () => {
    const wrapper = mountTrail(items, { density: 'comfortable' });
    const trail = wrapper.findComponent(VBreadcrumbs);

    expect(trail.props('density')).toBe('compact');
    expect(trail.classes()).toEqual(
      expect.arrayContaining(['fr-breadcrumbs__trail', 'text-body-medium', 'font-weight-medium']),
    );
  });

  it('shows every title, with a small, muted chevron between each two', () => {
    const wrapper = mountTrail();

    expect(wrapper.findAll('.v-breadcrumbs-item').map((item) => item.text())).toEqual([
      'Garden',
      'Plants',
      'Tomato',
    ]);
    const dividers = wrapper.findAll('.v-breadcrumbs-divider');
    expect(dividers).toHaveLength(2);
    for (const divider of dividers) {
      const icon = divider.find('.v-icon');
      expect(icon.classes()).toEqual(
        expect.arrayContaining(['mdi-chevron-right', 'v-icon--size-small', 'text-medium-emphasis']),
      );
    }
  });

  it('links every item but the last, which is the current page', () => {
    const wrapper = mountTrail();
    const links = wrapper.findAll('.v-breadcrumbs-item');

    expect(links[0]?.find('a').attributes('href')).toBe('/garden');
    expect(links[1]?.find('a').attributes('href')).toBe('/garden/plants');
    expect(links[2]?.find('a').exists()).toBe(false);
    expect(links[2]?.attributes('aria-current')).toBe('page');
    expect(links[0]?.attributes('aria-current')).toBeUndefined();
  });

  it('marks the last item current even when it links, and matches the others exactly', () => {
    const wrapper = mountTrail([
      { title: 'Garden', href: '/garden' },
      { title: 'Plants', href: '/garden/plants' },
    ]);
    const [garden, plants] = wrapper.findAllComponents(VBreadcrumbsItem);

    expect(garden?.props()).toMatchObject({ exact: true, active: false });
    expect(plants?.props('active')).toBe(true);
    expect(plants?.attributes('aria-current')).toBe('page');
  });

  it('does not link a disabled item', () => {
    const wrapper = mountTrail([
      { title: 'Garden', href: '/garden', disabled: true },
      { title: 'Tomato' },
    ]);

    expect(wrapper.find('.v-breadcrumbs-item').classes()).toContain('v-breadcrumbs-item--disabled');
  });

  it('shows nothing but the landmark for an empty trail', () => {
    const wrapper = mountTrail([]);

    expect(wrapper.findAll('.v-breadcrumbs-item')).toHaveLength(0);
  });

  it('no longer takes a divider or a divider slot', () => {
    const wrapper = mountWithVuetify(FrBreadcrumbs, {
      props: { items },
      attrs: { divider: '/' },
      slots: { divider: () => h('b', { class: 'mine' }, '>') },
    } as never);

    expect(wrapper.find('.mine').exists()).toBe(false);
    expect(wrapper.text()).not.toContain('/');
  });

  it('puts attributes and classes on the nav', () => {
    const wrapper = mountTrail(items, { id: 'crumbs', class: 'mine' });

    expect(wrapper.attributes('id')).toBe('crumbs');
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-breadcrumbs', 'mine']));
  });
});

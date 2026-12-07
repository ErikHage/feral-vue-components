import { h } from 'vue';
import { VList } from 'vuetify/components';
import { FrList, FrListHeader, FrListItem } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrList', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one compact VList, marked fr-list', () => {
    const wrapper = mountWithVuetify(FrList);

    expect(wrapper.findAllComponents(VList)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-list', 'fr-list', 'v-list--density-compact']),
    );
  });

  it("keeps compact over the caller's density", () => {
    const wrapper = mountWithVuetify(FrList, { attrs: { density: 'comfortable' } });

    expect(wrapper.findComponent(VList).props('density')).toBe('compact');
  });

  it('renders the rows written in its default slot', () => {
    const wrapper = mountWithVuetify(FrList, {
      slots: {
        default: () => [
          h(FrListHeader, { title: 'Herbs' }),
          h(FrListItem, { title: 'Recurrence', subtitle: 'Weekly' }),
        ],
      },
    });

    expect(wrapper.find('.fr-list-header').text()).toBe('Herbs');
    expect(wrapper.find('.v-list-item-title').text()).toBe('Recurrence');
    expect(wrapper.find('.v-list-item-subtitle').text()).toBe('Weekly');
  });

  it('builds no rows from items', () => {
    const wrapper = mountWithVuetify(FrList, { attrs: { items: ['Basil', 'Tomato'] } });

    expect(wrapper.findAll('.v-list-item')).toHaveLength(0);
  });

  it('keeps the space above and below the rows unless padding is none', () => {
    expect(mountWithVuetify(FrList).classes()).not.toContain('py-0');
    expect(mountWithVuetify(FrList, { props: { padding: 'none' } }).classes()).toContain('py-0');
  });

  it('rejects an unknown padding', () => {
    mountWithVuetify(FrList, { props: { padding: 'small' as 'none' } });

    expect(String(warn.mock.calls[0]?.[0])).toContain(
      'custom validator check failed for prop "padding"',
    );
    warn.mockReset();
  });

  it('rounds and insets its rows with nav', () => {
    const plain = mountWithVuetify(FrList);
    const nav = mountWithVuetify(FrList, { props: { nav: true } });

    expect(plain.classes()).not.toContain('v-list--nav');
    expect(nav.classes()).toContain('v-list--nav');
  });

  it("passes VList's other props on, untyped", () => {
    const wrapper = mountWithVuetify(FrList, { attrs: { lines: 'two' } });

    expect(wrapper.classes()).toContain('v-list--two-line');
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrList, {
      attrs: { class: 'mb-4', 'aria-label': 'Days', 'data-test': 'list' },
    });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-list', 'fr-list', 'mb-4']));
    expect(wrapper.attributes('aria-label')).toBe('Days');
    expect(wrapper.attributes('data-test')).toBe('list');
  });
});

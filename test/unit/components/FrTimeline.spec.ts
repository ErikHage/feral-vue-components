import { VTimeline, VTimelineItem } from 'vuetify/components';
import { FrTimeline } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

interface Run {
  title: string;
  tone?: string;
  outcome?: string;
}

const runs: Run[] = [
  { title: 'Nightly', tone: 'danger', outcome: 'Failed' },
  { title: 'Release', tone: 'success', outcome: 'Passed' },
  { title: 'Draft' },
];

function mountRuns(props: Record<string, unknown> = {}) {
  return mountWithVuetify(FrTimeline, {
    props: { items: runs, ...props },
    slots: { item: '<template #item="{ item, index }">{{ index }} {{ item.title }}</template>' },
  });
}

describe('FrTimeline', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('is one VTimeline, marked fr-timeline, a list with every event on its end side', () => {
    const wrapper = mountRuns();
    const timeline = wrapper.findComponent(VTimeline);

    expect(wrapper.findAllComponents(VTimeline)).toHaveLength(1);
    expect(timeline.classes()).toContain('fr-timeline');
    expect(timeline.attributes('role')).toBe('list');
    expect(timeline.props('side')).toBe('end');
    expect(timeline.props('align')).toBe('start');
    expect(timeline.props('density')).toBe('default');
  });

  it('shows each item in order as a list item, from the item slot, given its index', () => {
    const rows = mountRuns().findAll('[role="listitem"]');

    expect(rows.map((row) => row.text())).toEqual(['0 Nightly', '1 Release', '2 Draft']);
  });

  it('shows nothing with no items', () => {
    const wrapper = mountWithVuetify(FrTimeline);

    expect(wrapper.findAllComponents(VTimelineItem)).toHaveLength(0);
  });

  it('colours each dot from a key of the item, grey where the item has none', () => {
    const dots = mountRuns({ color: 'tone' })
      .findAllComponents(VTimelineItem)
      .map((dot) => dot.props('dotColor'));

    expect(dots).toEqual(['error', 'success', 'grey-lighten-1']);
  });

  it('colours each dot from a function of the item', () => {
    const dots = mountRuns({ color: (run: Run) => (run.outcome ? 'blue' : undefined) })
      .findAllComponents(VTimelineItem)
      .map((dot) => dot.props('dotColor'));

    expect(dots).toEqual(['blue', 'blue', 'grey-lighten-1']);
  });

  it('has grey dots with no color, and for items that are not objects', () => {
    const plain = mountRuns().findAllComponents(VTimelineItem);
    const strings = mountWithVuetify(FrTimeline, {
      props: { items: ['Sowed'], color: 'length' as never },
    }).findAllComponents(VTimelineItem);

    expect(plain.map((dot) => dot.props('dotColor'))).toEqual(Array(3).fill('grey-lighten-1'));
    expect(strings.map((dot) => dot.props('dotColor'))).toEqual(['grey-lighten-1']);
  });

  it('ignores a key whose value is not a string', () => {
    const wrapper = mountWithVuetify(FrTimeline, {
      props: { items: [{ tone: 3 }], color: 'tone' as never },
    });

    expect(wrapper.findComponent(VTimelineItem).props('dotColor')).toBe('grey-lighten-1');
  });

  it('reads out each status before the content, hidden from sight', () => {
    const rows = mountRuns({ statusLabel: 'outcome' }).findAll('[role="listitem"]');
    const statuses = rows.map((row) => row.find('.d-sr-only'));

    expect(statuses[0]?.text()).toBe('Failed:');
    expect(rows[0]?.text()).toBe('Failed: 0 Nightly');
    expect(statuses[1]?.text()).toBe('Passed:');
    expect(statuses[2]?.exists()).toBe(false);
  });

  it('reads each status from a function of the item', () => {
    const rows = mountRuns({
      statusLabel: (run: Run) => (run.tone === 'danger' ? 'Broken' : undefined),
    }).findAll('[role="listitem"]');

    expect(rows.map((row) => row.find('.d-sr-only').exists())).toEqual([true, false, false]);
    expect(rows[0]?.find('.d-sr-only').text()).toBe('Broken:');
  });

  it('has small dots, x-small and compact when size is small', () => {
    const plain = mountRuns();
    const small = mountRuns({ size: 'small' });

    expect(plain.findComponent(VTimelineItem).props('size')).toBe('small');
    expect(small.findComponent(VTimelineItem).props('size')).toBe('x-small');
    expect(small.findComponent(VTimeline).props('density')).toBe('compact');
  });
});

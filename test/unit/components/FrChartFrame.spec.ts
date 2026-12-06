import { h } from 'vue';
import { FrChartFrame } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrChartFrame', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders a div, marked fr-chart-frame, at the given height, holding the chart', () => {
    const wrapper = mountWithVuetify(FrChartFrame, {
      props: { height: 240 },
      slots: { default: () => h('canvas', { class: 'chart' }) },
    });

    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toEqual(['fr-chart-frame']);
    expect((wrapper.element as HTMLElement).style.height).toBe('240px');
    expect(wrapper.find('.fr-chart-frame > canvas.chart').exists()).toBe(true);
  });

  it('is an image named by label', () => {
    const wrapper = mountWithVuetify(FrChartFrame, {
      props: { height: 200, label: 'Latency over the last hour, p99 under 2ms' },
    });

    expect(wrapper.attributes()).toMatchObject({
      role: 'img',
      'aria-label': 'Latency over the last hour, p99 under 2ms',
    });
  });

  it('has no role, name or description without label and summary', () => {
    const attributes = mountWithVuetify(FrChartFrame, { props: { height: 200 } }).attributes();

    expect(attributes.role).toBeUndefined();
    expect(attributes['aria-label']).toBeUndefined();
    expect(attributes['aria-describedby']).toBeUndefined();
  });

  it('is described by the summary, which only screen readers get', () => {
    const wrapper = mountWithVuetify(FrChartFrame, {
      props: { height: 200, label: 'Latency' },
      slots: { summary: () => h('table', { class: 'figures' }) },
    });
    const id = wrapper.attributes('aria-describedby');
    const summary = wrapper.find(`[id="${id}"]`);

    expect(id).toBeTruthy();
    expect(summary.classes()).toContain('d-sr-only');
    expect(summary.find('table.figures').exists()).toBe(true);
  });

  it("passes the caller's attributes and classes through", () => {
    const wrapper = mountWithVuetify(FrChartFrame, {
      props: { height: 200 },
      attrs: { id: 'latency', class: 'mb-4', 'data-test': 'chart' },
    });

    expect(wrapper.classes()).toEqual(['fr-chart-frame', 'mb-4']);
    expect(wrapper.attributes()).toMatchObject({ id: 'latency', 'data-test': 'chart' });
  });
});

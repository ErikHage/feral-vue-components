import { defineComponent, h, nextTick, ref } from 'vue';
import {
  FrBackToTop,
  FrChip,
  FrLabelsProvider,
  FrSpinner,
  FrSteps,
  frDefaultLabels,
  type FrLabels,
  type FrLabelsOverride,
  useFrLabels,
} from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

/** Mounts a component that shows the labels it reads, within the given providers */
function readLabels(...overrides: FrLabelsOverride[]) {
  let read: FrLabels | undefined;
  const Reader = defineComponent({
    setup() {
      const labels = useFrLabels();
      return () => {
        read = labels.value;
        return h('span');
      };
    },
  });
  const tree = overrides.reduceRight<() => ReturnType<typeof h>>(
    (inner, labels) => () => h(FrLabelsProvider, { labels }, { default: inner }),
    () => h(Reader),
  );
  mountWithVuetify(defineComponent({ render: tree }));
  return read!;
}

describe('FrLabelsProvider', () => {
  it('gives the English labels where there is no provider', () => {
    expect(readLabels()).toBe(frDefaultLabels);
    expect(frDefaultLabels.table.next).toBe('Next');
    expect(frDefaultLabels.commandPalette.count(0)).toBe('No matches found');
    expect(frDefaultLabels.commandPalette.count(1)).toBe('1 result');
    expect(frDefaultLabels.commandPalette.count(3)).toBe('3 results');
    expect(frDefaultLabels.colorField.pick()).toBe('Pick a color');
    expect(frDefaultLabels.colorField.pick('Bed')).toBe('Pick Bed');
  });

  it('changes only the labels given, keeping the rest of their group', () => {
    const labels = readLabels({ loading: 'Laden', table: { next: 'Weiter' } });

    expect(labels.loading).toBe('Laden');
    expect(labels.table).toEqual({ ...frDefaultLabels.table, next: 'Weiter' });
    expect(labels.steps).toEqual(frDefaultLabels.steps);
  });

  it("lets an inner provider change what the outer one gave, keeping the outer's others", () => {
    const labels = readLabels(
      { loading: 'Laden', table: { next: 'Weiter', last: 'Ende' } },
      { table: { next: 'Vor' } },
    );

    expect(labels.loading).toBe('Laden');
    expect(labels.table).toMatchObject({ next: 'Vor', last: 'Ende', first: 'First' });
  });

  it('keeps the outer label where one is given as undefined', () => {
    const labels = readLabels({ loading: 'Laden' }, { loading: undefined, table: undefined });

    expect(labels.loading).toBe('Laden');
    expect(labels.table).toEqual(frDefaultLabels.table);
  });

  it('takes a function for a label that holds a value', () => {
    const labels = readLabels({ chip: { remove: (label) => `${label} entfernen` } });

    expect(labels.chip.remove('Basil')).toBe('Basil entfernen');
  });

  it('renders only its slot', () => {
    const wrapper = mountWithVuetify(FrLabelsProvider, {
      slots: { default: () => h('p', { class: 'inside' }, 'Text') },
    });

    expect(wrapper.html()).toBe('<p class="inside">Text</p>');
  });

  it('reaches the components inside it, and follows a change to labels', async () => {
    const loading = ref('Laden');
    const wrapper = mountWithVuetify(
      defineComponent({
        render: () =>
          h(
            FrLabelsProvider,
            { labels: { loading: loading.value, steps: { done: 'erledigt' } } },
            {
              default: () => [
                h(FrSpinner),
                h(FrChip, { label: 'Basil', removable: true }),
                h(FrSteps, { steps: ['Sow', 'Grow'], modelValue: 'Grow' }),
              ],
            },
          ),
      }),
    );

    expect(wrapper.find('.fr-spinner').attributes('aria-label')).toBe('Laden');
    expect(wrapper.find('.v-chip__close').attributes('aria-label')).toBe('Remove Basil');
    expect(wrapper.find('.fr-steps .d-sr-only').text()).toBe('erledigt');

    loading.value = 'Wird geladen';
    await nextTick();

    expect(wrapper.find('.fr-spinner').attributes('aria-label')).toBe('Wird geladen');
  });

  it("gives way to a component's own prop", async () => {
    const wrapper = mountWithVuetify(
      defineComponent({
        render: () =>
          h(
            FrLabelsProvider,
            { labels: { backToTop: 'Nach oben' } },
            { default: () => h(FrBackToTop, { threshold: -1, label: 'Top' }) },
          ),
      }),
      { attachTo: document.body } as never,
    );
    await nextTick();

    expect(wrapper.find('.fr-back-to-top').attributes('aria-label')).toBe('Top');
    wrapper.unmount();
  });
});

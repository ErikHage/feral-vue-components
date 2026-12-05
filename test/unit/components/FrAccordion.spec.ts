import { defineComponent, h, ref } from 'vue';
import { VExpansionPanel, VExpansionPanels } from 'vuetify/components';
import { FrAccordion, FrAccordionPanel } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const panels = () => [
  h(FrAccordionPanel, { title: 'Seeds', text: 'Sow in March', value: 'seeds' }),
  h(FrAccordionPanel, { title: 'Harvest', text: 'Pick in August', value: 'harvest' }),
];

const open = (wrapper: ReturnType<typeof mountWithVuetify>) =>
  wrapper
    .findAllComponents(VExpansionPanel)
    .map((panel) => panel.classes('v-expansion-panel--active'));

describe('FrAccordion', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VExpansionPanels, marked fr-accordion', () => {
    const wrapper = mountWithVuetify(FrAccordion);

    expect(wrapper.findAllComponents(VExpansionPanels)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-expansion-panels', 'fr-accordion']),
    );
  });

  it('looks like an FrCard: raised and rounded, its panels raised too, whatever the caller passes', () => {
    const wrapper = mountWithVuetify(FrAccordion, {
      attrs: { variant: 'popout', elevation: 0, rounded: 0 },
      slots: { default: panels },
    });

    expect(wrapper.findComponent(VExpansionPanels).props()).toMatchObject({
      variant: 'default',
      elevation: 2,
      rounded: 'lg',
    });
    const shadows = wrapper.findAll('.v-expansion-panel__shadow');
    expect(shadows).toHaveLength(2);
    for (const shadow of shadows) {
      expect(shadow.classes()).toContain('elevation-2');
    }
  });

  it("keeps Vuetify's rows unless compact, which keeps a title's height when it opens", () => {
    const plain = mountWithVuetify(FrAccordion, { slots: { default: panels } });
    expect(plain.classes()).not.toContain('fr-accordion--compact');
    expect(plain.findComponent(VExpansionPanels).props('static')).toBe(false);
    plain.unmount();

    const compact = mountWithVuetify(FrAccordion, {
      props: { density: 'compact' },
      slots: { default: panels },
    });
    expect(compact.classes()).toContain('fr-accordion--compact');
    expect(compact.find('.v-expansion-panel-title').classes()).toContain(
      'v-expansion-panel-title--static',
    );
  });

  it('opens its panels from v-model and emits the change', async () => {
    const onUpdate = vi.fn();
    const wrapper = mountWithVuetify(FrAccordion, {
      props: { modelValue: 'seeds', 'onUpdate:modelValue': onUpdate },
      slots: { default: panels },
    });

    expect(open(wrapper)).toEqual([true, false]);
    await wrapper.findAll('.v-expansion-panel-title')[1]?.trigger('click');

    expect(onUpdate).toHaveBeenLastCalledWith('harvest');
  });

  it('keeps its own open panel without v-model', async () => {
    const wrapper = mountWithVuetify(FrAccordion, { slots: { default: panels } });

    expect(open(wrapper)).toEqual([false, false]);
    await wrapper.findAll('.v-expansion-panel-title')[0]?.trigger('click');
    expect(open(wrapper)).toEqual([true, false]);
    await wrapper.findAll('.v-expansion-panel-title')[1]?.trigger('click');
    expect(open(wrapper)).toEqual([false, true]);
  });

  // The spec this was ported from fell back to the last panel opened when v-model became null
  it('closes every panel when v-model is set to null', async () => {
    const value = ref<unknown>(null);
    const Host = defineComponent({
      render: () =>
        h(
          FrAccordion,
          {
            modelValue: value.value,
            'onUpdate:modelValue': (next: unknown) => (value.value = next),
          },
          { default: panels },
        ),
    });
    const wrapper = mountWithVuetify(Host);

    await wrapper.findAll('.v-expansion-panel-title')[0]?.trigger('click');
    expect(value.value).toBe('seeds');
    expect(open(wrapper)).toEqual([true, false]);

    value.value = null;
    await wrapper.vm.$nextTick();

    expect(open(wrapper)).toEqual([false, false]);
  });

  it('opens several panels at once with multiple, v-model an array', async () => {
    const onUpdate = vi.fn();
    const wrapper = mountWithVuetify(FrAccordion, {
      props: { multiple: true, 'onUpdate:modelValue': onUpdate },
      slots: { default: panels },
    });

    for (const title of wrapper.findAll('.v-expansion-panel-title')) {
      await title.trigger('click');
    }

    expect(open(wrapper)).toEqual([true, true]);
    expect(onUpdate).toHaveBeenLastCalledWith(['seeds', 'harvest']);
  });

  it('passes through attributes and classes', () => {
    const wrapper = mountWithVuetify(FrAccordion, {
      attrs: { class: 'plot-accordion', 'data-test': 'accordion', id: 'plot' },
    });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-expansion-panels', 'fr-accordion', 'plot-accordion']),
    );
    expect(wrapper.attributes()).toMatchObject({ 'data-test': 'accordion', id: 'plot' });
  });
});

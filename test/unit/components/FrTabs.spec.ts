import { h, nextTick } from 'vue';
import { VTab, VTabs } from 'vuetify/components';
import { FrTabs, type FrTabsSlotScope } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const options = [
  { label: 'To Start', value: 'planning' },
  { label: 'To Plant', value: 'propagation' },
  { label: 'Done', value: 'done', locked: true },
];

describe('FrTabs', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VTabs inside a div marked fr-tabs', () => {
    const wrapper = mountWithVuetify(FrTabs, { props: { options } });

    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toEqual(['fr-tabs']);
    expect(wrapper.findAllComponents(VTabs)).toHaveLength(1);
  });

  it('builds a tab per option, in order, read through label and value', () => {
    const wrapper = mountWithVuetify(FrTabs, { props: { options } });
    const tabs = wrapper.findAllComponents(VTab);

    expect(tabs.map((tab) => tab.text())).toEqual(['To Start', 'To Plant', 'Done']);
    expect(tabs.map((tab) => tab.props('value'))).toEqual(['planning', 'propagation', 'done']);
  });

  it('uses a plain option as both label and value', () => {
    const wrapper = mountWithVuetify(FrTabs, { props: { options: ['Details', 2] } });
    const tabs = wrapper.findAllComponents(VTab);

    expect(tabs.map((tab) => [tab.text(), tab.props('value')])).toEqual([
      ['Details', 'Details'],
      ['2', 2],
    ]);
  });

  it('reads options through keys or functions', () => {
    const wrapper = mountWithVuetify(FrTabs, {
      props: {
        options: [{ name: 'Sow', id: 1 }],
        optionLabel: (option: unknown) => (option as { name: string }).name.toUpperCase(),
        optionValue: 'id',
      },
    });
    const tab = wrapper.findComponent(VTab);

    expect(tab.text()).toBe('SOW');
    expect(tab.props('value')).toBe(1);
  });

  it('disables the tabs optionDisabled flags', () => {
    const wrapper = mountWithVuetify(FrTabs, {
      props: { options, optionDisabled: 'locked' },
    });

    expect(wrapper.findAllComponents(VTab).map((tab) => tab.props('disabled'))).toEqual([
      false,
      false,
      true,
    ]);
  });

  it('selects the first tab while v-model is empty, and follows v-model', async () => {
    const onUpdate = vi.fn();
    const wrapper = mountWithVuetify(FrTabs, {
      props: { options, 'onUpdate:modelValue': onUpdate },
    });
    await nextTick();

    expect(onUpdate).toHaveBeenLastCalledWith('planning');

    await wrapper.findAll('[role="tab"]')[1]!.trigger('click');

    expect(onUpdate).toHaveBeenLastCalledWith('propagation');
    expect(wrapper.findAll('[role="tab"]')[1]!.attributes('aria-selected')).toBe('true');
  });

  it('draws no panel without a default slot', () => {
    const wrapper = mountWithVuetify(FrTabs, { props: { options } });

    expect(wrapper.find('[role="tabpanel"]').exists()).toBe(false);
    expect(wrapper.classes()).not.toContain('fr-tabs--with-panel');
    expect(wrapper.find('[role="tab"]').attributes('aria-controls')).toBeUndefined();
  });

  it('puts the default slot on a panel, given the selected tab, named by that tab', async () => {
    const wrapper = mountWithVuetify(FrTabs, {
      props: { options, modelValue: 'propagation' },
      slots: { default: ({ tab }: FrTabsSlotScope) => h('p', { class: 'content' }, String(tab)) },
    });
    const panel = wrapper.find('[role="tabpanel"]');
    const tabs = wrapper.findAll('[role="tab"]');

    expect(wrapper.classes()).toContain('fr-tabs--with-panel');
    expect(panel.find('.content').text()).toBe('propagation');
    expect(panel.attributes('aria-labelledby')).toBe(tabs[1]!.attributes('id'));
    expect(tabs.map((tab) => tab.attributes('aria-controls'))).toEqual([
      panel.attributes('id'),
      panel.attributes('id'),
      panel.attributes('id'),
    ]);

    await wrapper.setProps({ modelValue: 'planning' });

    expect(panel.find('.content').text()).toBe('planning');
    expect(panel.attributes('aria-labelledby')).toBe(tabs[0]!.attributes('id'));
  });

  it('gives its tabs ids of their own, different for two sets of tabs', () => {
    const wrapper = mountWithVuetify({
      render: () => [h(FrTabs, { options }), h(FrTabs, { options })],
    });
    const ids = wrapper.findAll('[role="tab"]').map((tab) => tab.attributes('id'));

    expect(new Set(ids).size).toBe(6);
  });

  it('names each tab idPrefix and its value, and its close button after it', () => {
    const wrapper = mountWithVuetify(FrTabs, {
      props: { options, idPrefix: 'stage-', optionClosable: 'locked' },
    });

    expect(wrapper.findAll('[role="tab"]').map((tab) => tab.attributes('id'))).toEqual([
      'stage-planning',
      'stage-propagation',
      'stage-done',
    ]);
    expect(wrapper.find('.fr-tabs__close').attributes('id')).toBe('stage-done-close');
  });

  it('leaves the panel unnamed while no tab holds its value', () => {
    const wrapper = mountWithVuetify(FrTabs, {
      props: { options: [], modelValue: 'gone' },
      slots: { default: () => 'Nothing' },
    });

    expect(wrapper.find('[role="tabpanel"]').attributes('aria-labelledby')).toBeUndefined();
  });

  it('names the tabs with label', () => {
    const wrapper = mountWithVuetify(FrTabs, { props: { options, label: 'Stage' } });

    expect(wrapper.find('[role="tablist"]').attributes('aria-label')).toBe('Stage');
  });

  it('shows the option slot in place of each label', () => {
    const wrapper = mountWithVuetify(FrTabs, {
      props: { options },
      slots: {
        option: ({ option, index }: { option: unknown; index: number }) =>
          h('em', `${index}: ${(option as { label: string }).label}`),
      },
    });

    expect(wrapper.findAll('[role="tab"] em').map((em) => em.text())).toEqual([
      '0: To Start',
      '1: To Plant',
      '2: Done',
    ]);
  });

  describe('closable tabs', () => {
    const mountClosable = (props: Record<string, unknown> = {}) =>
      mountWithVuetify(FrTabs, {
        props: { options, modelValue: 'planning', optionClosable: 'locked', ...props },
      });

    it('puts a close button on the tabs optionClosable flags, named by the tab', () => {
      const wrapper = mountClosable();
      const tabs = wrapper.findAll('[role="tab"]');
      const close = tabs[2]!.find('.fr-tabs__close');

      expect(tabs[0]!.find('.fr-tabs__close').exists()).toBe(false);
      expect(close.attributes('role')).toBe('button');
      expect(close.attributes('aria-label')).toBe('Close Done');
      expect(close.attributes('tabindex')).toBeUndefined();
      expect(close.attributes('id')).toBeUndefined();
    });

    it('names the close button with closeLabel', () => {
      const wrapper = mountClosable({ closeLabel: 'Fermer' });

      expect(wrapper.find('.fr-tabs__close').attributes('aria-label')).toBe('Fermer Done');
    });

    it('emits close with the value on a click, without selecting the tab', async () => {
      const onClose = vi.fn();
      const onUpdate = vi.fn();
      const wrapper = mountClosable({ onClose, 'onUpdate:modelValue': onUpdate });

      await wrapper.find('.fr-tabs__close').trigger('click');

      expect(onClose).toHaveBeenCalledExactlyOnceWith('done');
      expect(onUpdate).not.toHaveBeenCalled();
    });

    it('emits close when Delete is pressed on a closable tab, and not on another', async () => {
      const onClose = vi.fn();
      const wrapper = mountClosable({ onClose });
      const tabs = wrapper.findAll('[role="tab"]');

      await tabs[0]!.trigger('keydown', { key: 'Delete' });
      expect(onClose).not.toHaveBeenCalled();

      await tabs[2]!.trigger('keydown', { key: 'Delete' });
      expect(onClose).toHaveBeenCalledExactlyOnceWith('done');
    });

    it('reads closable through a function', () => {
      const wrapper = mountClosable({
        optionClosable: (option: unknown) => (option as { value: string }).value !== 'done',
      });

      expect(wrapper.findAll('.fr-tabs__close')).toHaveLength(2);
    });
  });

  it('is a default density, and compact and marked small with size small', () => {
    const plain = mountWithVuetify(FrTabs, { props: { options } });
    const small = mountWithVuetify(FrTabs, { props: { options, size: 'small' } });

    expect(plain.findComponent(VTabs).props('density')).toBe('default');
    expect(small.findComponent(VTabs).props('density')).toBe('compact');
    expect(small.classes()).toContain('fr-tabs--small');
  });

  it('rejects a size other than small', () => {
    const wrapper = mountWithVuetify(FrTabs, { props: { options } });
    const validator = (
      wrapper.vm.$options.props as { size: { validator: (value: string) => boolean } }
    ).size.validator;

    expect(validator('small')).toBe(true);
    expect(validator('large')).toBe(false);
  });

  it('is marked fill with fill', () => {
    const wrapper = mountWithVuetify(FrTabs, { props: { options, fill: true } });

    expect(wrapper.classes()).toContain('fr-tabs--fill');
  });

  it("puts class and style on the div, and the caller's other attributes on VTabs under the look", () => {
    const wrapper = mountWithVuetify(FrTabs, {
      props: { options, label: 'Stage', alignTabs: 'center', grow: true },
      attrs: {
        class: 'mt-4',
        style: 'max-width: 600px',
        'data-test': 'stage',
        density: 'comfortable',
        'aria-label': 'Ignored',
      },
    });
    const tablist = wrapper.find('[role="tablist"]');

    expect(wrapper.classes()).toContain('mt-4');
    expect(wrapper.attributes('style')).toContain('max-width: 600px');
    expect(wrapper.attributes('data-test')).toBeUndefined();
    expect(tablist.attributes('data-test')).toBe('stage');
    expect(tablist.classes()).not.toContain('mt-4');
    expect(wrapper.findComponent(VTabs).props()).toMatchObject({
      alignTabs: 'center',
      grow: true,
      density: 'default',
    });
    expect(tablist.attributes('aria-label')).toBe('Stage');
  });
});

import { h } from 'vue';
import { VIcon } from 'vuetify/components';
import { FrCheckboxGroup } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const CROPS = ['Basil', 'Leek', 'Chard'];

type Wrapper = ReturnType<typeof mountWithVuetify>;

function mountGroup(
  props: Record<string, unknown> = {},
  options: { attrs?: Record<string, unknown>; slots?: Record<string, () => unknown> } = {},
) {
  return mountWithVuetify(FrCheckboxGroup, {
    props: { options: CROPS, ...props },
    ...options,
  } as never);
}

const labels = (wrapper: Wrapper) =>
  wrapper.findAll('[role="group"] .v-checkbox label').map((label) => label.text());
const inputs = (wrapper: Wrapper) => wrapper.findAll('[role="group"] input[type="checkbox"]');

describe('FrCheckboxGroup', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('is an FrFieldGroup marked fr-checkbox-group, with a checkbox per option in a group', () => {
    const wrapper = mountGroup({ label: 'Crops' });

    expect(wrapper.classes()).toEqual(['fr-field-group', 'field-group', 'fr-checkbox-group']);
    expect(wrapper.find('.field-group > label').text()).toBe('Crops');
    expect(labels(wrapper)).toEqual(CROPS);
    expect(wrapper.find('[role="group"]').classes()).toEqual(
      expect.arrayContaining(['d-flex', 'flex-wrap', 'ga-2']),
    );
  });

  it('ticks the options in v-model, and leaves no space under each checkbox', () => {
    const wrapper = mountGroup({ modelValue: ['Leek'] });

    expect(inputs(wrapper).map((input) => (input.element as HTMLInputElement).checked)).toEqual([
      false,
      true,
      false,
    ]);
    for (const details of wrapper.findAll('.v-input__details')) {
      expect(details.classes()).toContain('v-input__details--hidden');
    }
  });

  it('emits the ticked values when an option is ticked or unticked', async () => {
    const wrapper = mountGroup({ modelValue: ['Leek'] });

    await inputs(wrapper)[0]!.setValue(true);
    await inputs(wrapper)[1]!.setValue(false);

    expect(wrapper.emitted('update:modelValue')).toEqual([[['Leek', 'Basil']], [[]]]);
  });

  it('reads object options through option-label and option-value', async () => {
    const options = [
      { name: 'Basil', id: 1 },
      { name: 'Leek', id: 2 },
    ];
    const wrapper = mountGroup({ options, optionLabel: 'name', optionValue: 'id' });

    expect(labels(wrapper)).toEqual(['Basil', 'Leek']);
    await inputs(wrapper)[1]!.setValue(true);
    expect(wrapper.emitted('update:modelValue')).toEqual([[[2]]]);
  });

  it('reads label and value by default, and shows plain values as their own labels', () => {
    const wrapper = mountGroup({ options: [{ label: 'Basil', value: 1 }, 7, null, false] });

    expect(labels(wrapper)).toEqual(['Basil', '7', 'null', 'false']);
  });

  it('names and describes the group by its label and description', () => {
    const wrapper = mountGroup({ label: 'Crops', description: 'Pick any' });
    const group = wrapper.find('[role="group"]');

    expect(group.attributes('aria-labelledby')).toBe(wrapper.find('label').attributes('id'));
    expect(group.attributes('aria-describedby')).toBe(wrapper.find('p').attributes('id'));
    expect(group.attributes('aria-labelledby')).toMatch(/-label$/);
  });

  it('points at no label or description that is not there', () => {
    const group = mountGroup().find('[role="group"]');

    expect(group.attributes('aria-labelledby')).toBeUndefined();
    expect(group.attributes('aria-describedby')).toBeUndefined();
  });

  it('gives each group ids of its own', () => {
    const wrapper = mountWithVuetify({
      render: () => [
        h(FrCheckboxGroup, { label: 'Crops', options: CROPS }),
        h(FrCheckboxGroup, { label: 'Herbs', options: CROPS }),
      ],
    });
    const ids = wrapper.findAll('[role="group"]').map((g) => g.attributes('aria-labelledby'));

    expect(new Set(ids).size).toBe(2);
  });

  it('passes required, the label icon and its colour to the label', () => {
    const wrapper = mountGroup({
      label: 'Crops',
      required: true,
      labelIcon: 'mdi-sprout',
      labelIconColor: 'danger',
    });

    // FrFieldGroup puts a non-breaking space before the asterisk
    expect(wrapper.find('label').text()).toBe('Crops *');
    expect(wrapper.findComponent(VIcon).props()).toMatchObject({
      icon: 'mdi-sprout',
      color: 'error',
    });
  });

  it('gives each checkbox an id from id-prefix and its value, and none without it', () => {
    const prefixed = mountGroup({ idPrefix: 'crop-' });

    expect(inputs(prefixed).map((input) => input.attributes('id'))).toEqual([
      'crop-Basil',
      'crop-Leek',
      'crop-Chard',
    ]);
    expect(inputs(mountGroup())[0]!.attributes('id')).not.toMatch(/^crop-/);
  });

  it('disables every checkbox with disabled', () => {
    const wrapper = mountGroup({ disabled: true });

    expect(inputs(wrapper).every((input) => input.attributes('disabled') !== undefined)).toBe(true);
  });

  it('shows empty-text in place of the group when there are no options', () => {
    const empty = mountGroup({ options: [], emptyText: 'No crops yet' });

    expect(empty.find('[role="group"]').exists()).toBe(false);
    expect(empty.find('.fr-checkbox-group__empty').text()).toBe('No crops yet');
    expect(empty.find('.fr-checkbox-group__empty').classes()).toContain('text-body-small');
  });

  it('shows an empty group without empty-text, and the group, not the text, with options', () => {
    expect(mountGroup({ options: [] }).find('[role="group"]').exists()).toBe(true);
    expect(
      mountGroup({ emptyText: 'No crops yet' }).find('.fr-checkbox-group__empty').exists(),
    ).toBe(false);
  });

  it('puts the append slot after the checkboxes, in the same row', () => {
    const wrapper = mountGroup({}, { slots: { append: () => h('a', { class: 'all' }, 'All') } });

    expect(wrapper.find('[role="group"]').element.lastElementChild?.classList).toContain('all');
  });

  it("passes through attributes, merging its classes with the caller's", () => {
    const wrapper = mountGroup({}, { attrs: { class: 'mb-4', id: 'crops', 'data-test': 'crops' } });

    expect(wrapper.classes()).toEqual([
      'fr-field-group',
      'field-group',
      'fr-checkbox-group',
      'mb-4',
    ]);
    expect(wrapper.attributes()).toMatchObject({ id: 'crops', 'data-test': 'crops' });
  });
});

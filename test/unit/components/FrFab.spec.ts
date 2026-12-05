import { VBtn } from 'vuetify/components';
import { VFabTransition } from 'vuetify/components/transitions';
import { FrFab } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const required = { icon: 'mdi-plus', label: 'Add a plot' };

function mountFab(props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) {
  return mountWithVuetify(FrFab, { props: { ...required, ...props }, attrs } as never);
}

describe('FrFab', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders one large, raised, rounded primary VBtn in the FAB transition, marked fr-fab', () => {
    const wrapper = mountFab();
    const button = wrapper.findComponent(VBtn);

    expect(wrapper.findComponent(VFabTransition).exists()).toBe(true);
    expect(wrapper.findAllComponents(VBtn)).toHaveLength(1);
    expect(button.classes()).toEqual(expect.arrayContaining(['fr-fab', 'fr-fab--bottom-end']));
    expect(button.props()).toMatchObject({
      size: 'large',
      variant: 'elevated',
      elevation: 8,
      rounded: 'lg',
      color: 'primary',
    });
  });

  it('shows only the icon, named by the label', () => {
    const button = mountFab().find('button');

    expect(button.attributes('aria-label')).toBe('Add a plot');
    expect(button.find('.mdi-plus').exists()).toBe(true);
    expect(button.text()).toBe('');
  });

  it('shows the label beside the icon when extended, named by that text', () => {
    const button = mountFab({ extended: true }).find('button');

    expect(button.attributes('aria-label')).toBeUndefined();
    expect(button.find('.v-btn__prepend .mdi-plus').exists()).toBe(true);
    expect(button.text()).toBe('Add a plot');
  });

  it.each(['bottom-end', 'bottom-start', 'top-end', 'top-start'])(
    'floats in the %s corner',
    (location) => {
      const wrapper = mountFab({ location });

      expect(wrapper.find('button').classes()).toContain(`fr-fab--${location}`);
    },
  );

  it.each([
    ['danger', 'error'],
    ['teal', 'teal'],
  ])('takes the colour %s as Vuetify %s', (color, vuetifyColor) => {
    expect(mountFab({ color }).findComponent(VBtn).props('color')).toBe(vuetifyColor);
  });

  it('keeps its look whatever the caller passes', () => {
    const button = mountFab({}, { variant: 'text', size: 'small', rounded: 0 }).findComponent(VBtn);

    expect(button.props()).toMatchObject({ variant: 'elevated', size: 'large', rounded: 'lg' });
  });

  it('shows and hides through v-model', async () => {
    const wrapper = mountFab({ modelValue: false });
    expect(wrapper.find('button').exists()).toBe(false);

    await wrapper.setProps({ modelValue: true });
    expect(wrapper.find('button').exists()).toBe(true);
  });

  it('puts the id, classes and click handler on the button', async () => {
    const onClick = vi.fn();
    const wrapper = mountFab({}, { id: 'add-plot', class: 'mine', onClick });
    const button = wrapper.find('button');

    expect(button.attributes('id')).toBe('add-plot');
    expect(button.classes()).toEqual(expect.arrayContaining(['fr-fab', 'mine']));
    await button.trigger('click');
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

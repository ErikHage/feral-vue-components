import { h } from 'vue';
import { VChip } from 'vuetify/components';
import { FrChip } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrChip', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  const chipOf = (wrapper: ReturnType<typeof mountWithVuetify>) => wrapper.findComponent(VChip);

  it('renders exactly one VChip, marked fr-chip', () => {
    const wrapper = mountWithVuetify(FrChip);

    expect(wrapper.findAllComponents(VChip)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-chip', 'fr-chip']));
  });

  it('is a tonal, standard-size, neutral pill by default', () => {
    const chip = chipOf(mountWithVuetify(FrChip));

    expect(chip.props()).toMatchObject({
      variant: 'tonal',
      size: 'default',
      color: undefined,
      label: false,
      closable: false,
    });
  });

  it('shows the label prop, or the default slot in its place', () => {
    expect(mountWithVuetify(FrChip, { props: { label: 'Basil' } }).text()).toBe('Basil');
    expect(mountWithVuetify(FrChip, { props: { label: 3 } }).text()).toBe('3');
    expect(
      mountWithVuetify(FrChip, {
        props: { label: 'Prop' },
        slots: { default: () => h('strong', 'Slot') },
      }).html(),
    ).toContain('<strong>Slot</strong>');
  });

  it.each([
    ['primary', 'primary'],
    ['danger', 'error'],
    ['neutral', undefined],
    ['green', 'green'],
  ])('draws color %s in Vuetify colour %s', (color, vuetify) => {
    expect(chipOf(mountWithVuetify(FrChip, { props: { color } })).props('color')).toBe(vuetify);
  });

  it('rejects a colour that is neither a tone nor a hue', () => {
    warn.mockImplementation(() => {});
    mountWithVuetify(FrChip, { props: { color: 'green-darken-2' } });

    expect(String(warn.mock.calls[0]?.[0])).toContain('Invalid prop');
    warn.mockReset();
  });

  it.each([
    ['tonal', 'tonal'],
    ['filled', 'flat'],
    ['text', 'text'],
  ] as const)('draws variant %s as Vuetify variant %s', (variant, vuetify) => {
    expect(chipOf(mountWithVuetify(FrChip, { props: { variant } })).props('variant')).toBe(vuetify);
  });

  it.each(['x-small', 'small', 'large'] as const)('passes size %s on', (size) => {
    const wrapper = mountWithVuetify(FrChip, { props: { size } });

    expect(chipOf(wrapper).props('size')).toBe(size);
    expect(wrapper.classes()).not.toContain('fr-chip--tag');
  });

  it('draws size tag as an x-small chip, marked fr-chip--tag', () => {
    const wrapper = mountWithVuetify(FrChip, { props: { size: 'tag', label: 'GET' } });

    expect(chipOf(wrapper).props('size')).toBe('x-small');
    expect(wrapper.classes()).toContain('fr-chip--tag');
  });

  it('squares its corners with square, and shows an icon before the text', () => {
    const wrapper = mountWithVuetify(FrChip, {
      props: { square: true, icon: 'mdi-sprout', label: 'Basil' },
    });

    expect(chipOf(wrapper).props('label')).toBe(true);
    expect(wrapper.find('.v-chip__prepend .mdi-sprout').exists()).toBe(true);
  });

  it('is a link with href, opening a new tab safely', () => {
    const wrapper = mountWithVuetify(FrChip, {
      props: { href: 'https://example.com', target: '_blank', label: 'Docs' },
    });

    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes()).toMatchObject({
      href: 'https://example.com',
      target: '_blank',
      rel: 'noopener noreferrer',
    });
    expect(wrapper.attributes('role')).toBeUndefined();
  });

  it('adds no rel to a link that opens in the same tab', () => {
    const wrapper = mountWithVuetify(FrChip, { props: { href: '#/basil' } });

    expect(wrapper.attributes('rel')).toBeUndefined();
  });

  it('is announced as a button when clicked, and passes the click on', async () => {
    const onClick = vi.fn();
    const wrapper = mountWithVuetify(FrChip, { props: { label: 'Basil' }, attrs: { onClick } });

    expect(wrapper.attributes('role')).toBe('button');
    expect(wrapper.attributes('tabindex')).toBe('0');
    await wrapper.trigger('click');
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('has no role without a click listener', () => {
    expect(mountWithVuetify(FrChip).attributes('role')).toBeUndefined();
  });

  it('greys out with disabled', () => {
    const wrapper = mountWithVuetify(FrChip, { props: { disabled: true } });

    expect(wrapper.classes()).toContain('v-chip--disabled');
  });

  it('gives a removable chip a close button named after its label, which emits remove and keeps the chip', async () => {
    const wrapper = mountWithVuetify(FrChip, { props: { label: 'Basil', removable: true } });
    const close = wrapper.find('.v-chip__close');

    expect(close.attributes('aria-label')).toBe('Remove Basil');
    await close.trigger('click');

    expect(wrapper.emitted('remove')).toHaveLength(1);
    expect(wrapper.find('.fr-chip').exists()).toBe(true);
  });

  it("keeps Vuetify's close label on a removable chip without a label", () => {
    const wrapper = mountWithVuetify(FrChip, { props: { removable: true } });

    expect(wrapper.find('.v-chip__close').attributes('aria-label')).toBe('Close');
  });

  it('moves focus to the next chip once one is removed: its close button, or the chip', async () => {
    const wrapper = mountWithVuetify(
      {
        components: { FrChip },
        template: `<div>
          <fr-chip id="a" label="A" removable />
          <fr-chip id="b" label="B" removable />
          <fr-chip id="c" label="C" @click="() => {}" />
        </div>`,
      },
      { attachTo: document.body },
    );

    await wrapper.find('#a .v-chip__close').trigger('click');
    expect(document.activeElement).toBe(wrapper.find('#b .v-chip__close').element);

    await wrapper.find('#b .v-chip__close').trigger('click');
    expect(document.activeElement).toBe(wrapper.find('#c').element);

    wrapper.unmount();
  });

  it('moves focus to the chip before when the last one is removed', async () => {
    const wrapper = mountWithVuetify(
      {
        components: { FrChip },
        template: `<div><fr-chip id="a" label="A" removable /><fr-chip id="b" label="B" removable /></div>`,
      },
      { attachTo: document.body },
    );

    await wrapper.find('#b .v-chip__close').trigger('click');
    expect(document.activeElement).toBe(wrapper.find('#a .v-chip__close').element);

    wrapper.unmount();
  });

  it('moves focus nowhere when a lone chip is removed', async () => {
    const wrapper = mountWithVuetify(FrChip, {
      props: { label: 'Basil', removable: true },
      attachTo: document.body,
    });

    await wrapper.find('.v-chip__close').trigger('click');

    expect(wrapper.emitted('remove')).toHaveLength(1);
    wrapper.unmount();
  });

  it("keeps its look over the caller's attributes, and passes the rest through", () => {
    const wrapper = mountWithVuetify(FrChip, {
      props: { variant: 'filled' },
      attrs: { variant: 'outlined', class: 'leaf-chip', 'data-test': 'chip', id: 'basil' },
    });

    expect(chipOf(wrapper).props('variant')).toBe('flat');
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-chip', 'leaf-chip']));
    expect(wrapper.attributes()).toMatchObject({ 'data-test': 'chip', id: 'basil' });
  });
});

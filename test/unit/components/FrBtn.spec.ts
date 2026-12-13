import { h } from 'vue';
import { VBadge, VBtn } from 'vuetify/components';
import { FrBtn } from '../../../src';
import { FrBtnContextProvider } from '../../../src/components/FrBtn/context';
import { mountWithVuetify } from '../helpers/mount';

describe('FrBtn', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  const btnOf = (wrapper: ReturnType<typeof mountWithVuetify>) => wrapper.findComponent(VBtn);

  it('renders exactly one VBtn, marked fr-btn', () => {
    const wrapper = mountWithVuetify(FrBtn, { props: { label: 'Save' } });

    expect(wrapper.findAllComponents(VBtn)).toHaveLength(1);
    expect(wrapper.element.tagName).toBe('BUTTON');
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-btn', 'fr-btn']));
  });

  it('is primary, filled and raised, rounded lg, at the standard size', () => {
    const btn = btnOf(mountWithVuetify(FrBtn, { props: { label: 'Save' } }));

    expect(btn.props()).toMatchObject({
      color: 'primary',
      variant: 'elevated',
      rounded: 'lg',
      size: 'default',
      density: 'default',
      block: false,
    });
  });

  it('shows the label, or the default slot in its place', () => {
    expect(mountWithVuetify(FrBtn, { props: { label: 'Save' } }).text()).toBe('Save');
    expect(
      mountWithVuetify(FrBtn, {
        props: { label: 'Prop' },
        slots: { default: () => h('strong', 'Slot') },
      }).html(),
    ).toContain('<strong>Slot</strong>');
  });

  it.each([
    ['neutral', undefined],
    ['success', 'success'],
    ['info', 'info'],
    ['warning', 'warning'],
    ['danger', 'error'],
    ['contrast', 'white'],
  ] as const)('draws color %s in Vuetify colour %s', (color, vuetify) => {
    expect(btnOf(mountWithVuetify(FrBtn, { props: { color, label: 'Go' } })).props('color')).toBe(
      vuetify,
    );
  });

  it.each([
    [{}, 'elevated'],
    [{ flat: true }, 'flat'],
    [{ variant: 'tonal' }, 'tonal'],
    [{ variant: 'text' }, 'text'],
    [{ variant: 'text', flat: true }, 'text'],
  ] as const)('draws %o as Vuetify variant %s', (props, vuetify) => {
    expect(
      btnOf(mountWithVuetify(FrBtn, { props: { label: 'Go', ...props } })).props('variant'),
    ).toBe(vuetify);
  });

  it.each(['x-small', 'small', 'large'] as const)('passes size %s on', (size) => {
    expect(btnOf(mountWithVuetify(FrBtn, { props: { size, label: 'Go' } })).props('size')).toBe(
      size,
    );
  });

  it('puts the icon before the label, or after it with icon-position end', () => {
    const start = mountWithVuetify(FrBtn, { props: { icon: 'mdi-content-save', label: 'Save' } });
    const end = mountWithVuetify(FrBtn, {
      props: { icon: 'mdi-chevron-right', iconPosition: 'end', label: 'Next' },
    });

    expect(btnOf(start).props()).toMatchObject({
      prependIcon: 'mdi-content-save',
      appendIcon: undefined,
      icon: false,
    });
    expect(start.find('.v-btn__prepend .mdi-content-save').exists()).toBe(true);
    expect(btnOf(end).props()).toMatchObject({
      prependIcon: undefined,
      appendIcon: 'mdi-chevron-right',
    });
  });

  it('is an icon button, comfortable and rounded lg, with an icon and no text', () => {
    const wrapper = mountWithVuetify(FrBtn, {
      props: { icon: 'mdi-sprout' },
      attrs: { 'aria-label': 'Sprout' },
    });

    expect(btnOf(wrapper).props()).toMatchObject({
      icon: 'mdi-sprout',
      density: 'comfortable',
      rounded: 'lg',
      color: 'primary',
      prependIcon: undefined,
    });
    expect(wrapper.classes()).toContain('v-btn--icon');
    expect(wrapper.attributes('aria-label')).toBe('Sprout');
  });

  it('is an icon button with the icon slot in place of the icon prop', () => {
    const wrapper = mountWithVuetify(FrBtn, {
      attrs: { 'aria-labelledby': 'elsewhere' },
      slots: { icon: () => h('span', { class: 'custom-icon' }, '🌱') },
    });

    expect(btnOf(wrapper).props('icon')).toBe(true);
    expect(wrapper.find('.custom-icon').exists()).toBe(true);
  });

  it('warns about an icon button that nothing names', () => {
    warn.mockImplementation(() => {});
    mountWithVuetify(FrBtn, { props: { icon: 'mdi-sprout' } });
    mountWithVuetify(FrBtn, { slots: { icon: () => '🌱' } });

    expect(String(warn.mock.calls[0]?.[0])).toContain(
      'FrBtn with icon mdi-sprout has no label or aria-label',
    );
    expect(String(warn.mock.calls[1]?.[0])).toContain('FrBtn with icon (slot) has no label');
    warn.mockReset();
  });

  it('passes loading, disabled, full-width, href, target and to on', () => {
    const btn = btnOf(
      mountWithVuetify(FrBtn, {
        props: {
          label: 'Go',
          loading: true,
          disabled: true,
          fullWidth: true,
          href: 'https://example.com',
          target: '_blank',
        },
      }),
    );

    expect(btn.props()).toMatchObject({
      loading: true,
      disabled: true,
      block: true,
      href: 'https://example.com',
    });
    expect(btn.attributes('target')).toBe('_blank');
  });

  it('binds type only when set, so a button in a form stays type="button"', () => {
    expect(mountWithVuetify(FrBtn, { props: { label: 'Go' } }).attributes('type')).toBe('button');
    expect(
      mountWithVuetify(FrBtn, { props: { label: 'Go', type: 'submit' } }).attributes('type'),
    ).toBe('submit');
  });

  it('lines its content up at the start with align start', () => {
    const wrapper = mountWithVuetify(FrBtn, { props: { label: 'Go', align: 'start' } });

    expect(wrapper.classes()).toContain('fr-btn--start');
    expect(wrapper.find('.v-btn__content > .fr-btn__label').classes()).toContain('text-truncate');
    expect(wrapper.find('.fr-btn__label').text()).toBe('Go');
    expect(mountWithVuetify(FrBtn, { props: { label: 'Go' } }).classes()).not.toContain(
      'fr-btn--start',
    );
  });

  it('wraps long text with wrap, at any alignment, and never ends it in an ellipsis', () => {
    const centred = mountWithVuetify(FrBtn, { props: { label: 'Cherokee Purple', wrap: true } });
    const start = mountWithVuetify(FrBtn, {
      props: { label: 'Cherokee Purple', wrap: true, align: 'start' },
    });

    expect(centred.classes()).toContain('fr-btn--wrap');
    expect(start.classes()).toEqual(expect.arrayContaining(['fr-btn--wrap', 'fr-btn--start']));
    expect(start.find('.fr-btn__label').classes()).not.toContain('text-truncate');
    expect(start.find('.fr-btn__label').text()).toBe('Cherokee Purple');
  });

  it('does not wrap by default, nor an icon button, which has no text', () => {
    const plain = mountWithVuetify(FrBtn, { props: { label: 'Go' } });
    const icon = mountWithVuetify(FrBtn, {
      props: { icon: 'mdi-plus', wrap: true },
      attrs: { 'aria-label': 'Add' },
    });

    expect(plain.classes()).not.toContain('fr-btn--wrap');
    expect(icon.classes()).not.toContain('fr-btn--wrap');
  });

  it('sits under a blank line as tall as a field label with field-height', () => {
    const wrapper = mountWithVuetify(FrBtn, {
      props: { label: 'Search', fieldHeight: true },
      attrs: { id: 'search' },
    });
    const spacer = wrapper.find('.fr-btn-field > span');

    expect(wrapper.classes()).toContain('fr-btn-field');
    expect(spacer.attributes('aria-hidden')).toBe('true');
    expect(spacer.element.textContent).toBe(' ');
    expect(spacer.classes()).toEqual(
      expect.arrayContaining(['text-body-medium', 'font-weight-semibold', 'mb-2']),
    );
    expect(wrapper.find('#search').classes()).toContain('fr-btn--field-height');
  });

  it('wraps the button in a counting badge, its attributes still on the button', () => {
    const wrapper = mountWithVuetify(FrBtn, {
      props: { label: 'Inbox', badge: 120, badgeMax: 99, badgeColor: 'info', badgeLabel: 'unread' },
      attrs: { id: 'inbox' },
    });
    const badge = wrapper.findComponent(VBadge);

    expect(badge.props()).toMatchObject({ content: '99+', color: 'info', dot: false });
    expect(wrapper.classes()).toContain('fr-btn-badge');
    expect(wrapper.find('#inbox').classes()).toContain('fr-btn');
  });

  it('shows a dot badge for badge true, in danger by default', () => {
    const badge = mountWithVuetify(FrBtn, { props: { label: 'Inbox', badge: true } }).findComponent(
      VBadge,
    );

    expect(badge.props()).toMatchObject({ dot: true, color: 'error' });
  });

  it('stretches the badge with full-width and field-height', () => {
    const wrapper = mountWithVuetify(FrBtn, {
      props: { label: 'Filters', badge: 2, fullWidth: true, fieldHeight: true },
    });

    expect(wrapper.find('.fr-btn-badge').classes()).toEqual(
      expect.arrayContaining(['fr-btn-badge--block', 'fr-btn-badge--stretch']),
    );
  });

  it('has no badge for badge false or unset', () => {
    expect(
      mountWithVuetify(FrBtn, { props: { label: 'Go' } })
        .findComponent(VBadge)
        .exists(),
    ).toBe(false);
    expect(
      mountWithVuetify(FrBtn, { props: { label: 'Go', badge: false } })
        .findComponent(VBadge)
        .exists(),
    ).toBe(false);
  });

  it('takes its variant from an action bar, unless it says otherwise', () => {
    const wrapper = mountWithVuetify(FrBtnContextProvider, {
      props: { variant: 'text' },
      slots: {
        default: () => [
          h(FrBtn, { class: 'save', label: 'Save' }),
          h(FrBtn, { class: 'delete', label: 'Delete', variant: 'filled' }),
        ],
      },
    });

    expect(wrapper.find('.save').classes()).toContain('v-btn--variant-text');
    expect(wrapper.find('.delete').classes()).toContain('v-btn--variant-elevated');
  });

  it('is flat inside a flat context', () => {
    const wrapper = mountWithVuetify(FrBtnContextProvider, {
      props: { flat: true },
      slots: { default: () => h(FrBtn, { label: 'Save' }) },
    });

    expect(wrapper.find('.v-btn').classes()).toContain('v-btn--variant-flat');
  });

  it('is square inside a square context', () => {
    const wrapper = mountWithVuetify(FrBtnContextProvider, {
      props: { square: true },
      slots: { default: () => h(FrBtn, { label: 'Save' }) },
    });

    expect(wrapper.findComponent(VBtn).props('rounded')).toBe(0);
  });

  it('renders nothing from an empty context', () => {
    expect(mountWithVuetify(FrBtnContextProvider).html()).toBe('');
  });

  it('emits click to the caller', async () => {
    const onClick = vi.fn();
    const wrapper = mountWithVuetify(FrBtn, { props: { label: 'Go' }, attrs: { onClick } });

    await wrapper.trigger('click');

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("keeps its look over the caller's attributes, and passes the rest through", () => {
    const wrapper = mountWithVuetify(FrBtn, {
      props: { label: 'Go' },
      attrs: { rounded: 0, density: 'compact', class: 'go', 'data-test': 'go', id: 'go' },
    });

    expect(btnOf(wrapper).props()).toMatchObject({ rounded: 'lg', density: 'default' });
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-btn', 'go']));
    expect(wrapper.attributes()).toMatchObject({ 'data-test': 'go', id: 'go' });
  });
});

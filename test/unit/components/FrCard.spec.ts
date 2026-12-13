import { h } from 'vue';
import { VBtn, VCard, VCardItem, VCardTitle } from 'vuetify/components';
import { FrBtn, FrCard } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrCard', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  const cardOf = (wrapper: ReturnType<typeof mountWithVuetify>) => wrapper.findComponent(VCard);

  it('renders exactly one VCard, marked fr-card', () => {
    const wrapper = mountWithVuetify(FrCard);

    expect(wrapper.findAllComponents(VCard)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-card', 'fr-card']));
  });

  it('is flat, rounded lg, borderless and uncoloured', () => {
    expect(cardOf(mountWithVuetify(FrCard)).props()).toMatchObject({
      variant: 'flat',
      elevation: undefined,
      rounded: 'lg',
      border: undefined,
      color: undefined,
    });
  });

  it('is elevated with a shadow when raised', () => {
    expect(cardOf(mountWithVuetify(FrCard, { props: { raised: true } })).props()).toMatchObject({
      variant: 'elevated',
      elevation: 2,
    });
  });

  it.each(['tonal', 'outlined'] as const)('takes variant %s, raised or not', (variant) => {
    expect(cardOf(mountWithVuetify(FrCard, { props: { variant } })).props('variant')).toBe(variant);
    expect(
      cardOf(mountWithVuetify(FrCard, { props: { variant, raised: true } })).props(),
    ).toMatchObject({ variant, elevation: 2 });
  });

  it.each([
    [{ tonal: true }, { variant: 'tonal' }],
    [
      { transparent: true, bordered: true },
      { variant: 'outlined', border: undefined },
    ],
    [{ transparent: true }, { variant: 'text', border: undefined }],
    [{ floating: true }, { variant: 'elevated', elevation: 12 }],
    [
      { raised: true, floating: true },
      { variant: 'elevated', elevation: 12 },
    ],
    [
      { tonal: true, raised: true },
      { variant: 'tonal', elevation: 2 },
    ],
  ])('draws the look flags %o as %o', (flags, drawn) => {
    expect(cardOf(mountWithVuetify(FrCard, { props: flags })).props()).toMatchObject(drawn);
  });

  it('has a border when bordered', () => {
    expect(cardOf(mountWithVuetify(FrCard, { props: { bordered: true } })).props('border')).toBe(
      true,
    );
  });

  it.each([
    ['danger', 'error'],
    ['green', 'green'],
    ['neutral', undefined],
  ])('draws color %s as Vuetify colour %s', (color, vuetify) => {
    expect(cardOf(mountWithVuetify(FrCard, { props: { color } })).props('color')).toBe(vuetify);
  });

  it.each([
    ['none', []],
    ['x-small', ['pa-3']],
    ['small', ['pa-4']],
    ['medium', ['pa-6']],
    ['large', ['pa-8']],
  ] as const)(
    'pads content with no header or actions straight in the card, padding %s',
    (padding, classes) => {
      const wrapper = mountWithVuetify(FrCard, {
        props: { padding },
        slots: { default: () => h('table', { class: 'body' }) },
      });

      expect(wrapper.find('.v-card > .body').exists()).toBe(true);
      expect(wrapper.classes().filter((c) => c.startsWith('pa-'))).toEqual(classes);
    },
  );

  it('is padded 24px by default', () => {
    expect(mountWithVuetify(FrCard).classes()).toContain('pa-6');
  });

  it('renders the title and subtitle in one item, its edges in line with the body', () => {
    const wrapper = mountWithVuetify(FrCard, {
      props: { title: 'Harvest', subtitle: 'Tomatoes' },
      slots: { default: () => h('p', { class: 'body' }, 'Body') },
    });
    const body = wrapper.find('.fr-card__body');

    expect(wrapper.findAllComponents(VCardItem)).toHaveLength(1);
    expect(wrapper.find('.v-card-item').classes()).toEqual(
      expect.arrayContaining(['px-6', 'pt-6', 'pb-3']),
    );
    expect(wrapper.find('.v-card-title').text()).toBe('Harvest');
    expect(wrapper.find('.v-card-subtitle').text()).toBe('Tomatoes');
    expect(body.classes()).toEqual(expect.arrayContaining(['pa-6', 'pt-0']));
    expect(body.find('.body').text()).toBe('Body');
    expect(wrapper.classes()).not.toContain('pa-6');
  });

  it.each([
    ['x-small', 'px-3 pt-3 pb-2', 'px-3 pb-3'],
    ['small', 'px-4 pt-4 pb-2', 'px-4 pb-4'],
    ['large', 'px-8 pt-8 pb-4', 'px-8 pb-8'],
  ] as const)('insets the header and actions to match padding %s', (padding, header, actions) => {
    const wrapper = mountWithVuetify(FrCard, {
      props: { title: 'Harvest', padding },
      slots: { actions: () => h('button', 'Save') },
    });

    expect(wrapper.find('.v-card-item').classes()).toEqual(
      expect.arrayContaining(header.split(' ')),
    );
    expect(wrapper.find('.v-card-actions').classes()).toEqual(
      expect.arrayContaining(actions.split(' ')),
    );
  });

  it('puts the body against the edges under a header with padding none', () => {
    const wrapper = mountWithVuetify(FrCard, {
      props: { title: 'Harvest', padding: 'none' },
      slots: { default: () => h('table'), actions: () => h('button', 'Save') },
    });

    expect(
      wrapper
        .find('.v-card-item')
        .classes()
        .filter((c) => /^p[a-z]?-/.test(c)),
    ).toEqual([]);
    expect(wrapper.find('.fr-card__body').classes()).toEqual(['fr-card__body']);
    expect(wrapper.find('.v-card-actions').classes()).toEqual(['v-card-actions']);
  });

  it('puts the body in a padded box under actions alone, without pt-0', () => {
    const wrapper = mountWithVuetify(FrCard, {
      slots: { default: () => 'Body', actions: () => h('button', 'Save') },
    });

    expect(wrapper.find('.fr-card__body').classes()).toEqual(['fr-card__body', 'pa-6']);
  });

  it('leaves out the subtitle when only a title is given', () => {
    expect(
      mountWithVuetify(FrCard, { props: { title: 'Harvest' } })
        .find('.v-card-subtitle')
        .exists(),
    ).toBe(false);
  });

  it('renders no header and no body box when there is nothing to put in them', () => {
    const wrapper = mountWithVuetify(FrCard, { props: { title: 'Harvest' } });

    expect(mountWithVuetify(FrCard).findComponent(VCardItem).exists()).toBe(false);
    expect(wrapper.find('.fr-card__body').exists()).toBe(false);
    expect(wrapper.find('.v-card-actions').exists()).toBe(false);
  });

  it('makes the title a heading at heading-level', () => {
    const wrapper = mountWithVuetify(FrCard, { props: { title: 'Harvest', headingLevel: 2 } });

    expect(wrapper.find('h2.v-card-title').text()).toBe('Harvest');
    expect(
      mountWithVuetify(FrCard, { props: { title: 'Harvest' } }).findComponent(VCardTitle).element
        .tagName,
    ).toBe('DIV');
  });

  it('lets the title and subtitle wrap with wrap-title, and not by default', () => {
    const plain = mountWithVuetify(FrCard, { props: { title: 'Plants' } });
    const wrapping = mountWithVuetify(FrCard, {
      props: { title: 'Cherokee Purple', subtitle: 'Heirloom tomato', wrapTitle: true },
    });

    expect(cardOf(plain).classes()).not.toContain('fr-card--wrap-title');
    expect(cardOf(wrapping).classes()).toContain('fr-card--wrap-title');
  });

  it('shrinks the title with title-size small', () => {
    const title = mountWithVuetify(FrCard, {
      props: { title: 'Section', titleSize: 'small' },
    }).find('.v-card-title');

    expect(title.classes()).toContain('text-title-medium');
  });

  it('puts title-end just after the title, and header-end at the far end', () => {
    const wrapper = mountWithVuetify(FrCard, {
      props: { title: 'Harvest', headingLevel: 3, titleSize: 'small' },
      slots: {
        'title-end': () => h('span', { class: 'status' }, 'Ripe'),
        'header-end': () => h('button', { class: 'star' }, '★'),
      },
    });
    const row = wrapper.find('.v-card-item__content > .d-flex');

    expect([...row.element.children].map((el) => el.tagName)).toEqual(['H3', 'SPAN']);
    expect(row.find('h3').classes()).toContain('text-title-medium');
    expect(row.find('.status').text()).toBe('Ripe');
    expect(wrapper.find('.v-card-item__append .star').exists()).toBe(true);
  });

  it('draws the header for header-end alone', () => {
    const wrapper = mountWithVuetify(FrCard, {
      slots: { 'header-end': () => h('button', { class: 'star' }, '★') },
    });

    expect(wrapper.find('.v-card-item__append .star').exists()).toBe(true);
  });

  it('replaces the title and subtitle with the title slot', () => {
    const wrapper = mountWithVuetify(FrCard, {
      props: { title: 'Prop title', subtitle: 'Prop subtitle' },
      slots: { title: () => h('b', { class: 'slot-title' }, 'Slot title') },
    });

    expect(wrapper.find('.v-card-item .slot-title').text()).toBe('Slot title');
    expect(wrapper.text()).not.toContain('Prop');
  });

  it('puts actions-start before the spacer and actions after it, as text buttons', () => {
    const wrapper = mountWithVuetify(FrCard, {
      slots: {
        'actions-start': () => h(FrBtn, { class: 'delete', label: 'Delete', color: 'danger' }),
        actions: () => [
          h(FrBtn, { class: 'save', label: 'Save' }),
          h(FrBtn, { class: 'go', label: 'Go', variant: 'filled' }),
        ],
      },
    });
    const children = [...wrapper.find('.v-card-actions').element.children];

    expect(children.map((el) => el.classList.contains('v-spacer'))).toEqual([
      false,
      true,
      false,
      false,
    ]);
    expect(wrapper.find('.save').classes()).toEqual(
      expect.arrayContaining(['text-primary', 'v-btn--variant-text']),
    );
    expect(wrapper.find('.delete').classes()).toContain('v-btn--variant-text');
    expect(wrapper.find('.go').classes()).toContain('v-btn--variant-elevated');
  });

  it('leaves buttons in the body to their own look', () => {
    const wrapper = mountWithVuetify(FrCard, {
      props: { title: 'Harvest' },
      slots: { default: () => h(FrBtn, { label: 'Go' }) },
    });

    expect(wrapper.findComponent(VBtn).classes()).toContain('v-btn--variant-elevated');
  });

  it('is a button that can be picked when selectable, with a border', async () => {
    const onClick = vi.fn();
    const wrapper = mountWithVuetify(FrCard, {
      props: { selectable: true },
      attrs: { onClick },
    });

    expect(wrapper.attributes()).toMatchObject({
      role: 'button',
      tabindex: '0',
      'aria-pressed': 'false',
    });
    expect(wrapper.classes()).toContain('fr-card--selectable');
    expect(cardOf(wrapper).props('border')).toBe(true);
    await wrapper.trigger('keydown', { key: 'Enter' });
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('is pressed and keeps its border when selected', () => {
    const wrapper = mountWithVuetify(FrCard, { props: { selectable: true, selected: true } });

    expect(wrapper.attributes('aria-pressed')).toBe('true');
    expect(wrapper.classes()).toContain('fr-card--selected');
    expect(
      mountWithVuetify(FrCard, { props: { selected: true } }).attributes('aria-pressed'),
    ).toBeUndefined();
  });

  it('is a button when clicked, but not pressed', async () => {
    const onClick = vi.fn();
    const onKeydown = vi.fn();
    const wrapper = mountWithVuetify(FrCard, { attrs: { onClick, onKeydown } });

    expect(wrapper.attributes('role')).toBe('button');
    expect(wrapper.attributes('aria-pressed')).toBeUndefined();
    await wrapper.trigger('keydown', { key: ' ' });

    expect(onClick).toHaveBeenCalledOnce();
    expect(onKeydown).toHaveBeenCalledOnce();
    expect(mountWithVuetify(FrCard).attributes('role')).toBeUndefined();
  });

  it('draws an accent stripe in a tone or hue, and none for neutral', () => {
    const wrapper = mountWithVuetify(FrCard, { props: { accent: 'danger' } });

    expect(wrapper.find('.fr-card__accent').classes()).toContain('text-error');
    expect(wrapper.classes()).toContain('fr-card--accented');
    expect(
      mountWithVuetify(FrCard, { props: { accent: 'neutral' } })
        .find('.fr-card__accent')
        .exists(),
    ).toBe(false);
  });

  it('fills its height with fill', () => {
    expect(mountWithVuetify(FrCard, { props: { fill: true } }).classes()).toContain(
      'fr-card--fill',
    );
  });

  it.each([
    [320, '320px'],
    ['20rem', '20rem'],
  ])('is held at width %s, narrower when there is less room', (width, css) => {
    const style = mountWithVuetify(FrCard, { props: { width } }).attributes('style');

    expect(style).toContain(`width: ${css}`);
    expect(style).toContain('max-width: 100%');
  });

  it.each([
    [true, '0px'],
    [64, '64px'],
  ])('sticks with sticky %s', (sticky, top) => {
    const wrapper = mountWithVuetify(FrCard, { props: { sticky } });

    expect(wrapper.classes()).toContain('fr-card--sticky');
    expect(wrapper.attributes('style')).toContain(`top: ${top}`);
  });

  it('neither sticks nor sets a width unless asked', () => {
    const wrapper = mountWithVuetify(FrCard);

    expect(wrapper.classes()).not.toContain('fr-card--sticky');
    expect(wrapper.attributes('style') ?? '').not.toMatch(/top|width/);
  });

  it("keeps its look over the caller's attributes, and passes the rest through", () => {
    const wrapper = mountWithVuetify(FrCard, {
      attrs: {
        rounded: 0,
        elevation: 8,
        class: 'plot-card',
        'data-test': 'card',
        id: 'plot',
      },
    });

    expect(cardOf(wrapper).props()).toMatchObject({
      variant: 'flat',
      rounded: 'lg',
      elevation: undefined,
    });
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-card', 'plot-card']));
    expect(wrapper.attributes()).toMatchObject({ 'data-test': 'card', id: 'plot' });
  });
});

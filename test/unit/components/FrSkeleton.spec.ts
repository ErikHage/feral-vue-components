import { VSkeletonLoader } from 'vuetify/components';
import { FrSkeleton } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrSkeleton', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('renders exactly one VSkeletonLoader, marked fr-skeleton', () => {
    const wrapper = mountWithVuetify(FrSkeleton);

    expect(wrapper.findAllComponents(VSkeletonLoader)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['v-skeleton-loader', 'fr-skeleton']));
  });

  it('is a line of text, announced as Loading, unless told otherwise', () => {
    const wrapper = mountWithVuetify(FrSkeleton);

    expect(wrapper.findComponent(VSkeletonLoader).props('type')).toBe('text');
    expect(wrapper.findAll('.v-skeleton-loader__text')).toHaveLength(1);
    expect(wrapper.attributes()).toMatchObject({ role: 'status', 'aria-label': 'Loading' });
    expect(wrapper.attributes('aria-live')).toBe('polite');
  });

  it.each([
    ['text', 'text', '.v-skeleton-loader__text'],
    ['heading', 'heading', '.v-skeleton-loader__heading'],
    ['paragraph', 'paragraph', '.v-skeleton-loader__paragraph'],
    ['list', 'list-item', '.v-skeleton-loader__list-item'],
    ['article', 'article', '.v-skeleton-loader__article'],
  ] as const)('draws variant %s as Vuetify type %s', (variant, type, selector) => {
    const wrapper = mountWithVuetify(FrSkeleton, { props: { variant } });

    expect(wrapper.findComponent(VSkeletonLoader).props('type')).toBe(type);
    expect(wrapper.find(selector).exists()).toBe(true);
  });

  it('rejects any other variant', () => {
    const validator = (
      FrSkeleton as unknown as { props: { variant: { validator: (v: string) => boolean } } }
    ).props.variant.validator;

    expect(validator('list')).toBe(true);
    expect(validator('card')).toBe(false);
    expect(validator('toString')).toBe(false);
  });

  it('stacks rows of the shape', () => {
    const wrapper = mountWithVuetify(FrSkeleton, { props: { variant: 'list', rows: 3 } });

    expect(wrapper.findComponent(VSkeletonLoader).props('type')).toBe('list-item@3');
    expect(wrapper.findAll('.v-skeleton-loader__list-item')).toHaveLength(3);
  });

  it('grows no wider than its width', () => {
    const wrapper = mountWithVuetify(FrSkeleton, { props: { width: 240 } });

    expect(wrapper.attributes('style')).toContain('max-width: 240px');
    expect(wrapper.attributes('style')).not.toMatch(/(^|[^-])width/);
  });

  it('says what is loading', () => {
    const wrapper = mountWithVuetify(FrSkeleton, { props: { label: 'Loading approvals' } });

    expect(wrapper.attributes('aria-label')).toBe('Loading approvals');
  });

  it('ignores a slot: it is always the skeleton', () => {
    const wrapper = mountWithVuetify(FrSkeleton, {
      slots: { default: '<p class="recipe">Tomato soup</p>' },
    } as never);

    expect(wrapper.find('.recipe').exists()).toBe(false);
    expect(wrapper.find('.v-skeleton-loader__text').exists()).toBe(true);
  });

  it('binds the caller attributes before its own props, so its own win', () => {
    const wrapper = mountWithVuetify(FrSkeleton, {
      attrs: { class: 'mx-auto', elevation: 2, type: 'card', role: 'alert', 'data-test': 'recipe' },
    });

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['fr-skeleton', 'mx-auto', 'elevation-2']),
    );
    expect(wrapper.attributes()).toMatchObject({ role: 'status', 'data-test': 'recipe' });
    expect(wrapper.findComponent(VSkeletonLoader).props('type')).toBe('text');
  });
});

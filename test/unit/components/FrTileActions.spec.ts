import { h } from 'vue';
import { VBtn } from 'vuetify/components';
import { FrBtn, FrIconBtn, FrTile, FrTileActions } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrTileActions', () => {
  it('is a span holding its buttons, hidden until the tile is hovered or holds focus', () => {
    const wrapper = mountWithVuetify(FrTileActions, {
      slots: { default: () => h(FrIconBtn, { icon: 'mdi-pin', label: 'Pin' }) },
    });

    expect(wrapper.element.tagName).toBe('SPAN');
    expect(wrapper.classes()).toEqual(['fr-tile-actions', 'fr-tile-actions--hidden']);
    expect(wrapper.find('button').attributes('aria-label')).toBe('Pin');
  });

  it('is always shown with shown', () => {
    const wrapper = mountWithVuetify(FrTileActions, { props: { shown: true } });

    expect(wrapper.classes()).toEqual(['fr-tile-actions']);
  });

  it('makes the FrBtns inside text buttons, unless they say otherwise', () => {
    const wrapper = mountWithVuetify(FrTileActions, {
      slots: {
        default: () => [
          h(FrBtn, { label: 'Retry' }),
          h(FrBtn, { label: 'Cancel', variant: 'tonal' }),
        ],
      },
    });
    const buttons = wrapper.findAllComponents(VBtn);

    expect(buttons[0]?.props('variant')).toBe('text');
    expect(buttons[1]?.props('variant')).toBe('tonal');
  });

  it('sits in a tile, its buttons still reachable by Tab', () => {
    const wrapper = mountWithVuetify(FrTile, {
      props: { color: 'danger' },
      slots: {
        default: () => [
          'Build 39',
          h(FrTileActions, () => h(FrIconBtn, { icon: 'mdi-refresh', label: 'Retry' })),
        ],
      },
    });

    expect(
      wrapper.find('.fr-tile .fr-tile-actions--hidden button').attributes('tabindex'),
    ).not.toBe('-1');
  });

  it('passes attributes on to its span', () => {
    const wrapper = mountWithVuetify(FrTileActions, { attrs: { id: 'build-actions' } });

    expect(wrapper.attributes('id')).toBe('build-actions');
  });
});

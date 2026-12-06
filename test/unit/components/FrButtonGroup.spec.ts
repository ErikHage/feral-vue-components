import { h } from 'vue';
import { VBtn, VBtnGroup } from 'vuetify/components';
import { FrBtn, FrButtonGroup } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

describe('FrButtonGroup', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  const mountGroup = (props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) =>
    mountWithVuetify(FrButtonGroup, {
      props: { label: 'Session actions', ...props },
      attrs,
      slots: {
        default: () => [
          h(FrBtn, { label: 'Reset', color: 'neutral' }),
          h(FrBtn, { label: 'Suspend', color: 'danger', variant: 'tonal' }),
        ],
      },
    });

  it('renders one VBtnGroup, marked fr-button-group, named by label', () => {
    const wrapper = mountGroup();

    expect(wrapper.findAllComponents(VBtnGroup)).toHaveLength(1);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['v-btn-group', 'fr-button-group', 'v-btn-group--divided']),
    );
    expect(wrapper.attributes()).toMatchObject({ role: 'group', 'aria-label': 'Session actions' });
  });

  it('is compact and rounded lg, as tall as a standard button', () => {
    expect(mountGroup().findComponent(VBtnGroup).props()).toMatchObject({
      density: 'compact',
      rounded: 'lg',
      divided: true,
    });
  });

  it('takes the default density with size large, marked to be as tall as a large button', () => {
    const wrapper = mountGroup({ size: 'large' });

    expect(wrapper.findComponent(VBtnGroup).props('density')).toBe('default');
    expect(wrapper.classes()).toContain('fr-button-group--large');
    expect(mountGroup().classes()).not.toContain('fr-button-group--large');
  });

  it('makes its buttons flat and square, keeping their own colours and variants', () => {
    const buttons = mountGroup().findAllComponents(VBtn);

    expect(buttons.map((button) => button.props('variant'))).toEqual(['flat', 'tonal']);
    expect(buttons.map((button) => button.props('rounded'))).toEqual([0, 0]);
    expect(buttons.map((button) => button.props('color'))).toEqual([undefined, 'error']);
  });

  it('fills its row with full-width', () => {
    expect(mountGroup({ fullWidth: true }).classes()).toContain('fr-button-group--full');
    expect(mountGroup().classes()).not.toContain('fr-button-group--full');
  });

  it("keeps its look over the caller's attributes, and passes the rest through", () => {
    const wrapper = mountGroup(
      {},
      { density: 'comfortable', role: 'toolbar', class: 'session', 'data-test': 'actions' },
    );

    expect(wrapper.findComponent(VBtnGroup).props('density')).toBe('compact');
    expect(wrapper.attributes()).toMatchObject({ role: 'group', 'data-test': 'actions' });
    expect(wrapper.classes()).toContain('session');
  });
});

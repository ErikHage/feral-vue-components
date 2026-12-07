import { flushPromises } from '@vue/test-utils';
import { defineComponent, h, nextTick } from 'vue';
import { VTooltip } from 'vuetify/components';
import { FrTooltip } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

/** A tooltip over a button. It renders in an overlay on body */
function mountTooltip(
  props: Record<string, unknown> = {},
  slots: Record<string, unknown> = {},
  attrs: Record<string, unknown> = {},
) {
  return mountWithVuetify(FrTooltip, {
    props: props as never,
    attrs,
    slots: { default: () => h('button', { class: 'copy' }, 'Copy'), ...slots },
    attachTo: document.body,
  });
}

// VTooltip renders even a shut tooltip, content and all, marking only an open one active
const tooltip = () => document.querySelector('.v-overlay-container .v-tooltip');
const open = () => document.querySelector('.v-overlay-container .v-tooltip.v-overlay--active');
const content = () => tooltip()?.querySelector('.v-overlay__content');

describe('FrTooltip', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    document.body.innerHTML = '';
  });

  it('renders exactly one VTooltip, marked fr-tooltip', async () => {
    const wrapper = mountTooltip({ text: 'Copy the link', modelValue: true });
    await nextTick();

    expect(wrapper.findAllComponents(VTooltip)).toHaveLength(1);
    expect(tooltip()?.classList).toContain('fr-tooltip');
  });

  it('wraps the default slot in an inline-flex span the tooltip describes', async () => {
    const wrapper = mountTooltip({ text: 'Copy the link', modelValue: true });
    await nextTick();
    const target = wrapper.find('.fr-tooltip__target');

    expect(target.element.tagName).toBe('SPAN');
    expect(target.classes()).toContain('d-inline-flex');
    expect(target.find('.copy').exists()).toBe(true);
    expect(open()?.id).toBe(target.attributes('aria-describedby'));
  });

  it('describes the focusable element inside by the tooltip too', async () => {
    const wrapper = mountTooltip({ text: 'Copy the link' });
    await nextTick();

    expect(wrapper.find('.copy').attributes('aria-describedby')).toBe(
      wrapper.find('.fr-tooltip__target').attributes('aria-describedby'),
    );
  });

  it('leaves a focusable element that is described already as it is', async () => {
    const wrapper = mountTooltip(
      { text: 'Copy the link' },
      { default: () => h('button', { class: 'copy', 'aria-describedby': 'own' }, 'Copy') },
    );
    await nextTick();

    expect(wrapper.find('.copy').attributes('aria-describedby')).toBe('own');
  });

  it('describes nothing inside when nothing inside takes focus', async () => {
    const wrapper = mountTooltip(
      { text: 'Whole text' },
      { default: () => h('span', { class: 'plain' }, 'Short') },
    );
    await nextTick();

    expect(wrapper.find('.plain').attributes('aria-describedby')).toBeUndefined();
  });

  it('takes the description back while disabled, and gives it again after', async () => {
    const wrapper = mountTooltip({ text: 'Copy the link' });
    await nextTick();
    const button = () => wrapper.find('.copy');

    await wrapper.setProps({ disabled: true } as never);
    expect(button().attributes('aria-describedby')).toBeUndefined();

    await wrapper.setProps({ disabled: false } as never);
    expect(button().attributes('aria-describedby')).toBeTruthy();
  });

  it('describes the new focusable element when what it wraps changes', async () => {
    const wrapper = mountWithVuetify(
      defineComponent({
        props: { first: Boolean },
        setup: (props) => () =>
          h(FrTooltip, { text: 'Hint' }, () =>
            props.first ? h('button', { class: 'one' }) : h('a', { class: 'two', href: '#' }),
          ),
      }),
      { props: { first: true }, attachTo: document.body },
    );
    await nextTick();

    await wrapper.setProps({ first: false });

    expect(wrapper.find('.two').attributes('aria-describedby')).toBeTruthy();
  });

  it('shows its text prop without a content slot', async () => {
    mountTooltip({ text: 'Copy the link', modelValue: true });
    await nextTick();

    expect(content()?.textContent).toBe('Copy the link');
  });

  it('shows the content slot in place of the text prop', async () => {
    mountTooltip(
      { text: 'Copy the link', modelValue: true },
      { content: () => h('strong', { class: 'rich' }, 'Copy: ctrl+c') },
    );
    await nextTick();

    expect(content()?.textContent).toBe('Copy: ctrl+c');
  });

  it('opens when what it wraps is hovered', async () => {
    const wrapper = mountTooltip({ text: 'Copy the link' }, {}, { openDelay: 0 });

    expect(open()).toBeNull();

    await wrapper.find('.fr-tooltip__target').trigger('mouseenter');
    await flushPromises();
    await vi.waitFor(() => expect(open()?.textContent).toBe('Copy the link'));
  });

  it('opens when focus arrives inside what it wraps, and shuts when it leaves', async () => {
    const wrapper = mountTooltip({ text: 'Copy the link' }, {}, { openDelay: 0, closeDelay: 0 });
    const outside = document.createElement('button');
    document.body.append(outside);

    (wrapper.find('.copy').element as HTMLButtonElement).focus();
    await vi.waitFor(() => expect(open()).not.toBeNull());

    outside.focus();
    await vi.waitFor(() => expect(open()).toBeNull());
  });

  it.each([
    ['disabled', { text: 'Copy the link', disabled: true }],
    ['without text or content', {}],
  ])('stays shut and describes nothing %s', async (_, props) => {
    const wrapper = mountTooltip(props, {}, { openDelay: 0 });

    await wrapper.find('.fr-tooltip__target').trigger('mouseenter');
    await flushPromises();
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(open()).toBeNull();
    expect(wrapper.findComponent(VTooltip).props('disabled')).toBe(true);
    expect(wrapper.find('.copy').attributes('aria-describedby')).toBeUndefined();
  });

  it('opens with only a content slot', () => {
    const wrapper = mountTooltip({}, { content: () => 'Rich' });

    expect(wrapper.findComponent(VTooltip).props('disabled')).toBe(false);
  });

  it('shows on top unless location says otherwise', () => {
    const plain = mountTooltip({ text: 'Hint' });
    const bottom = mountTooltip({ text: 'Hint', location: 'bottom' });

    expect(plain.findComponent(VTooltip).props('location')).toBe('top');
    expect(bottom.findComponent(VTooltip).props('location')).toBe('bottom');
  });

  it('rejects a location other than top, bottom, left or right', () => {
    const wrapper = mountTooltip({ text: 'Hint' });
    const validator = (
      wrapper.vm.$options.props as { location: { validator: (value: string) => boolean } }
    ).location.validator;

    expect(['top', 'bottom', 'left', 'right'].map(validator)).toEqual([true, true, true, true]);
    expect(validator('end')).toBe(false);
  });

  it("passes the caller's other attributes on to VTooltip", () => {
    const wrapper = mountTooltip({ text: 'Hint' }, {}, { openDelay: 300, maxWidth: 200 });

    expect(wrapper.findComponent(VTooltip).props()).toMatchObject({
      openDelay: 300,
      maxWidth: 200,
    });
  });

  it('opens from code over a target, with no wrapper, without a default slot', async () => {
    const anchor = document.createElement('div');
    document.body.append(anchor);
    const wrapper = mountWithVuetify(FrTooltip, {
      attrs: { modelValue: true, target: anchor, openOnHover: false },
      slots: { content: () => h('div', { class: 'card' }, 'Bed 3') },
      attachTo: document.body,
    });
    await nextTick();

    expect(wrapper.find('.fr-tooltip__target').exists()).toBe(false);
    expect(open()?.querySelector('.card')?.textContent).toBe('Bed 3');
  });

  it('passes classes on to the tooltip', async () => {
    mountTooltip({ text: 'Copy', modelValue: true }, {}, { class: 'hint' });
    await nextTick();

    expect(tooltip()?.classList).toContain('hint');
  });
});

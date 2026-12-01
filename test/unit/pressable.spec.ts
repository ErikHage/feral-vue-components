import { mount } from '@vue/test-utils';
import { defineComponent, h } from 'vue';
import { pressableAttrs } from '../../src/utils/pressable';

/** A span bound to pressableAttrs through Vue, as a component would bind it, with a link inside */
function mountPressable() {
  const onClick = vi.fn();
  const wrapper = mount(
    defineComponent({
      render: () => h('span', { ...pressableAttrs(), onClick }, [h('a', { href: '#' }, 'inner')]),
    }),
    { attachTo: document.body },
  );
  return { wrapper, onClick };
}

describe('pressableAttrs', () => {
  it('makes the element a focusable button', () => {
    const { wrapper } = mountPressable();

    expect(wrapper.attributes('role')).toBe('button');
    expect(wrapper.attributes('tabindex')).toBe('0');
    wrapper.unmount();
  });

  it.each(['Enter', ' '])('clicks the element on %j, without the default action', async (key) => {
    const { wrapper, onClick } = mountPressable();
    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });

    wrapper.element.dispatchEvent(event);

    expect(onClick).toHaveBeenCalledOnce();
    expect(event.defaultPrevented).toBe(true);
    wrapper.unmount();
  });

  it('ignores other keys', () => {
    const { wrapper, onClick } = mountPressable();
    const event = new KeyboardEvent('keydown', { key: 'a', bubbles: true, cancelable: true });

    wrapper.element.dispatchEvent(event);

    expect(onClick).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
    wrapper.unmount();
  });

  it('ignores a key pressed in an element inside it', () => {
    const { wrapper, onClick } = mountPressable();
    const event = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });

    wrapper.find('a').element.dispatchEvent(event);

    expect(onClick).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
    wrapper.unmount();
  });
});

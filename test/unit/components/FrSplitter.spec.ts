import { h, nextTick } from 'vue';
import type { DOMWrapper } from '@vue/test-utils';
import { FrSplitter } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const panes = {
  first: () => h('div', { class: 'instruments' }, 'Instruments'),
  second: () => h('div', { class: 'chart' }, 'Chart'),
};

/** Mounts a splitter 1000px wide (or tall) from 100px in, as the browser would lay it out */
function mountSplitter(props: Record<string, unknown> = {}, attached = false) {
  const wrapper = mountWithVuetify(FrSplitter, {
    props: { label: 'Instruments', ...props },
    slots: panes,
    attachTo: attached ? document.body : undefined,
  });
  vi.spyOn(wrapper.element, 'getBoundingClientRect').mockReturnValue({
    left: 100,
    top: 100,
    width: 1000,
    height: 1000,
  } as DOMRect);
  return wrapper;
}

/**
 * Sends a pointer event to the handle as the browser would: jsdom has no PointerEvent, and Vue
 * Test Utils' trigger cannot set a mouse event's button
 */
async function point(
  handle: DOMWrapper<Element>,
  type: string,
  { pointerId, ...init }: MouseEventInit & { pointerId?: number } = {},
) {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, ...init });
  Object.defineProperty(event, 'pointerId', { value: pointerId ?? 1 });
  handle.element.dispatchEvent(event);
  await nextTick();
  return event;
}

/** The first pane's share the splitter shows */
function first(wrapper: ReturnType<typeof mountWithVuetify>) {
  return (wrapper.element as HTMLElement).style.getPropertyValue('--fr-splitter-first');
}

describe('FrSplitter', () => {
  let warn: ReturnType<typeof vi.spyOn>;
  let capture: ReturnType<typeof vi.fn<(pointerId: number) => void>>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
    capture = vi.fn<(pointerId: number) => void>();
    HTMLElement.prototype.setPointerCapture = capture;
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    delete (HTMLElement.prototype as Partial<HTMLElement>).setPointerCapture;
  });

  it('lays out its two panes in a row around a handle, half each', () => {
    const wrapper = mountSplitter();
    const [firstPane, handle, secondPane] = wrapper.findAll('.fr-splitter > *');

    expect(wrapper.classes().sort()).toEqual(['fr-splitter', 'fr-splitter--row']);
    expect(firstPane!.classes()).toEqual(['fr-splitter__pane']);
    expect(firstPane!.find('.instruments').exists()).toBe(true);
    expect(handle!.classes()).toEqual(['fr-splitter__handle']);
    expect(secondPane!.find('.chart').exists()).toBe(true);
    expect(first(wrapper)).toBe('50%');
    expect((wrapper.element as HTMLElement).style.height).toBe('');
  });

  it('is a focusable vertical separator between the panes, named by its label', () => {
    const wrapper = mountSplitter();

    expect(wrapper.find('.fr-splitter__handle').attributes()).toMatchObject({
      role: 'separator',
      tabindex: '0',
      'aria-orientation': 'vertical',
      'aria-valuenow': '50',
      'aria-valuemin': '10',
      'aria-valuemax': '90',
      'aria-label': 'Instruments',
    });
  });

  it('stacks the panes, with a horizontal separator, in a column', () => {
    const wrapper = mountSplitter({ direction: 'column' });

    expect(wrapper.classes()).toContain('fr-splitter--column');
    expect(wrapper.find('.fr-splitter__handle').attributes('aria-orientation')).toBe('horizontal');
  });

  it.each([
    [480, '480px'],
    ['480', '480px'],
    ['50vh', '50vh'],
  ])('is %j tall', (height, css) => {
    const wrapper = mountSplitter({ height });

    expect((wrapper.element as HTMLElement).style.height).toBe(css);
  });

  it('shows its v-model as the first pane share, rounded for assistive technology', () => {
    const wrapper = mountSplitter({ modelValue: 33.4 });

    expect(first(wrapper)).toBe('33.4%');
    expect(wrapper.find('.fr-splitter__handle').attributes('aria-valuenow')).toBe('33');
  });

  it('keeps a v-model outside min and max within them', () => {
    const low = mountSplitter({ modelValue: 2 });
    const high = mountSplitter({ modelValue: 95, max: 80 });

    expect(first(low)).toBe('10%');
    expect(low.find('.fr-splitter__handle').attributes('aria-valuenow')).toBe('10');
    expect(first(high)).toBe('80%');
    expect(high.find('.fr-splitter__handle').attributes('aria-valuenow')).toBe('80');
  });

  it.each([
    ['row', 'ArrowRight', 55],
    ['row', 'ArrowLeft', 45],
    ['column', 'ArrowDown', 55],
    ['column', 'ArrowUp', 45],
    ['row', 'Home', 10],
    ['row', 'End', 90],
  ])('moves the handle in a %s with %s', async (direction, key, share) => {
    const wrapper = mountSplitter({ direction });

    await wrapper.find('.fr-splitter__handle').trigger('keydown', { key });

    expect(wrapper.emitted('update:modelValue')).toEqual([[share]]);
    expect(first(wrapper)).toBe(`${share}%`);
  });

  it('ignores the other keys, and the arrows across its direction', async () => {
    const wrapper = mountSplitter();
    const handle = wrapper.find('.fr-splitter__handle');

    await handle.trigger('keydown', { key: 'ArrowDown' });
    await handle.trigger('keydown', { key: 'Tab' });

    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('moves no further than its limits, and steps from them', async () => {
    const wrapper = mountSplitter({ modelValue: 88 });
    const handle = wrapper.find('.fr-splitter__handle');

    await handle.trigger('keydown', { key: 'ArrowRight' });
    await handle.trigger('keydown', { key: 'ArrowRight' });

    expect(wrapper.emitted('update:modelValue')).toEqual([[90]]);
  });

  it('steps from the share it shows when its v-model is outside its limits', async () => {
    const wrapper = mountSplitter({ modelValue: 99 });

    await wrapper.find('.fr-splitter__handle').trigger('keydown', { key: 'ArrowLeft' });

    expect(wrapper.emitted('update:modelValue')).toEqual([[85]]);
  });

  it('follows the pointer while the handle is dragged, live', async () => {
    const wrapper = mountSplitter({}, true);
    const handle = wrapper.find('.fr-splitter__handle');

    const down = await point(handle, 'pointerdown', { button: 0, pointerId: 7, clientX: 600 });
    await point(handle, 'pointermove', { clientX: 400 });
    await point(handle, 'pointermove', { clientX: 2000 });
    await point(handle, 'pointerup');
    await point(handle, 'pointermove', { clientX: 500 });

    expect(down.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(handle.element);
    expect(capture).toHaveBeenCalledWith(7);
    expect(wrapper.emitted('update:modelValue')).toEqual([[30], [90]]);
    wrapper.unmount();
  });

  it('follows the pointer down a column', async () => {
    const wrapper = mountSplitter({ direction: 'column' });
    const handle = wrapper.find('.fr-splitter__handle');

    await point(handle, 'pointerdown', { button: 0, clientY: 600 });
    await point(handle, 'pointermove', { clientY: 350 });

    expect(wrapper.emitted('update:modelValue')).toEqual([[25]]);
  });

  it('stops following the pointer once it loses it', async () => {
    const wrapper = mountSplitter();
    const handle = wrapper.find('.fr-splitter__handle');

    await point(handle, 'pointerdown', { button: 0 });
    await point(handle, 'lostpointercapture');
    await point(handle, 'pointermove', { clientX: 400 });

    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('is not dragged by the other buttons, nor while it has no size', async () => {
    const wrapper = mountSplitter();
    const handle = wrapper.find('.fr-splitter__handle');

    await point(handle, 'pointerdown', { button: 2 });
    await point(handle, 'pointermove', { clientX: 400 });
    vi.spyOn(wrapper.element, 'getBoundingClientRect').mockReturnValue({} as DOMRect);
    await point(handle, 'pointerdown', { button: 0 });
    await point(handle, 'pointermove', { clientX: 400 });

    expect(capture).not.toHaveBeenCalled();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it("passes through attributes, merging its class and style with the caller's", () => {
    const wrapper = mountWithVuetify(FrSplitter, {
      props: { label: 'Instruments', height: 400 },
      attrs: { id: 'console', class: 'border', style: 'margin: 8px' },
    });

    expect(wrapper.attributes('id')).toBe('console');
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-splitter', 'border']));
    expect(wrapper.attributes('style')).toContain('height: 400px');
    expect(wrapper.attributes('style')).toContain('margin: 8px');
  });
});

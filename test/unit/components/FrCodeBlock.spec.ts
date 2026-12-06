import { flushPromises } from '@vue/test-utils';
import { h, nextTick } from 'vue';
import { FrCodeBlock } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const code = 'const plants = [\n  "tomato",\n  "basil",\n];\n';

type Wrapper = ReturnType<typeof mountWithVuetify>;

/** Stands in for the browser's clipboard: writeText resolves, or rejects with `error` */
function stubClipboard(error?: Error) {
  const writeText = vi.fn(() => (error ? Promise.reject(error) : Promise.resolve()));
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  return writeText;
}

const copyButton = (wrapper: Wrapper) => wrapper.find('button.fr-code-block__copy');
const announced = (wrapper: Wrapper) => wrapper.find('[aria-live="polite"]').text();

describe('FrCodeBlock', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    vi.useRealTimers();
    Reflect.deleteProperty(navigator, 'clipboard');
  });

  it('renders a single <pre>, marked fr-code-block, with no inline look', () => {
    const wrapper = mountWithVuetify(FrCodeBlock);

    expect(wrapper.element.tagName).toBe('PRE');
    expect(wrapper.classes()).toEqual(['fr-code-block']);
    expect(wrapper.attributes('style')).toBeUndefined();
  });

  it('shows the default slot exactly as written, adding no whitespace', () => {
    const wrapper = mountWithVuetify(FrCodeBlock, { slots: { default: () => code } });

    expect(wrapper.element.textContent).toBe(code);
  });

  it('holds elements in the slot, a <code> say', () => {
    const wrapper = mountWithVuetify(FrCodeBlock, {
      slots: { default: () => h('code', { class: 'language-ts' }, 'let a = 1;') },
    });

    expect(wrapper.find('pre > code.language-ts').text()).toBe('let a = 1;');
  });

  it.each([
    [240, '240px'],
    ['50vh', '50vh'],
  ])('scrolls past max-height %s', (maxHeight, css) => {
    expect(
      (mountWithVuetify(FrCodeBlock, { props: { maxHeight } }).element as HTMLElement).style
        .maxHeight,
    ).toBe(css);
  });

  it('is a named region in the tab order with a label, and neither without', () => {
    const named = mountWithVuetify(FrCodeBlock, { props: { label: 'Request body' } });
    const plain = mountWithVuetify(FrCodeBlock);

    expect(named.attributes()).toMatchObject({
      role: 'region',
      'aria-label': 'Request body',
      tabindex: '0',
    });
    expect(plain.attributes('role')).toBeUndefined();
    expect(plain.attributes('tabindex')).toBeUndefined();
  });

  it('has no copy button unless copyable', () => {
    expect(mountWithVuetify(FrCodeBlock).find('button').exists()).toBe(false);
  });

  it('copies the text without the button, then shows and announces it did, for 2 seconds', async () => {
    vi.useFakeTimers();
    const writeText = stubClipboard();
    const wrapper = mountWithVuetify(FrCodeBlock, {
      props: { copyable: true },
      slots: { default: () => code },
    });

    expect(copyButton(wrapper).attributes('aria-label')).toBe('Copy to clipboard');
    expect(copyButton(wrapper).classes()).toEqual(
      expect.arrayContaining(['fr-icon-btn', 'v-btn--size-x-small']),
    );
    await copyButton(wrapper).trigger('click');
    await flushPromises();

    expect(writeText).toHaveBeenCalledWith(code);
    expect(copyButton(wrapper).attributes('aria-label')).toBe('Copied');
    expect(copyButton(wrapper).classes()).toContain('text-success');
    expect(announced(wrapper)).toBe('Copied');

    vi.advanceTimersByTime(2000);
    await nextTick();
    expect(copyButton(wrapper).attributes('aria-label')).toBe('Copy to clipboard');
    expect(announced(wrapper)).toBe('');
  });

  it('shows and announces a failed copy', async () => {
    stubClipboard(new Error('Denied'));
    const wrapper = mountWithVuetify(FrCodeBlock, {
      props: { copyable: true },
      slots: { default: () => 'npm test' },
    });

    await copyButton(wrapper).trigger('click');
    await flushPromises();

    expect(copyButton(wrapper).attributes('aria-label')).toBe('Copy failed');
    expect(copyButton(wrapper).classes()).toContain('text-error');
    expect(announced(wrapper)).toBe('Copy failed');
  });

  it('copies an empty block as empty text', async () => {
    const writeText = stubClipboard();
    const wrapper = mountWithVuetify(FrCodeBlock, { props: { copyable: true } });

    await copyButton(wrapper).trigger('click');
    await flushPromises();

    expect(writeText).toHaveBeenCalledWith('');
  });

  it("merges the caller's classes and styles, and passes attributes through", () => {
    const wrapper = mountWithVuetify(FrCodeBlock, {
      props: { maxHeight: 100 },
      attrs: { class: 'pa-2', style: 'padding: 4px', 'data-test': 'code', id: 'plot' },
    });
    const style = (wrapper.element as HTMLElement).style;

    expect(wrapper.classes()).toEqual(['fr-code-block', 'pa-2']);
    expect(style.padding).toBe('4px');
    expect(style.maxHeight).toBe('100px');
    expect(wrapper.attributes()).toMatchObject({ 'data-test': 'code', id: 'plot' });
  });
});

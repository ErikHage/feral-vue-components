import { flushPromises } from '@vue/test-utils';
import { nextTick } from 'vue';
import { VTooltip } from 'vuetify/components/VTooltip';
import { FrCopyField } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const HASH = 'a1b2c3d4e5f6g7h8';

type Wrapper = ReturnType<typeof mountWithVuetify>;

function mountField(props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) {
  return mountWithVuetify(FrCopyField, { props: { text: HASH, ...props }, attrs });
}

/** Stands in for the browser's clipboard: writeText resolves, or rejects with `error` */
function stubClipboard(error?: Error) {
  const writeText = vi.fn(() => (error ? Promise.reject(error) : Promise.resolve()));
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  return writeText;
}

const button = (wrapper: Wrapper) => wrapper.find('button.fr-copy-field__button');
const shown = (wrapper: Wrapper) => wrapper.find('.fr-copy-field__text').text();
const announced = (wrapper: Wrapper) => wrapper.find('[aria-live="polite"]').text();

async function click(wrapper: Wrapper) {
  await button(wrapper).trigger('click');
  await flushPromises();
}

describe('FrCopyField', () => {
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

  it('shows the whole text by default, then a copy button, with nothing announced', () => {
    const wrapper = mountField();

    expect(wrapper.element.tagName).toBe('SPAN');
    expect(wrapper.classes()).toContain('fr-copy-field');
    expect(shown(wrapper)).toBe(HASH);
    expect(wrapper.find('.fr-copy-field__text').attributes('aria-hidden')).toBeUndefined();
    expect(wrapper.findAll('.d-sr-only')).toHaveLength(1);
    expect(announced(wrapper)).toBe('');
    expect(button(wrapper).attributes('aria-label')).toBe('Copy to clipboard');
    expect(button(wrapper).find('.mdi-content-copy').exists()).toBe(true);
    expect(button(wrapper).classes()).toContain('v-btn--size-x-small');
  });

  it('keeps the button for a hover by default, and in view with show-button always', () => {
    const always = mountField({ showButton: 'always' });

    expect(button(mountField()).classes()).not.toContain('fr-copy-field__button--shown');
    expect(button(mountField({ showButton: 'hover' })).classes()).not.toContain(
      'fr-copy-field__button--shown',
    );
    expect(button(always).classes()).toContain('fr-copy-field__button--shown');
  });

  it('keeps the button in view after a copy, with show-button always', async () => {
    vi.useFakeTimers();
    stubClipboard();
    const wrapper = mountField({ showButton: 'always' });

    await click(wrapper);
    vi.advanceTimersByTime(2000);
    await nextTick();

    expect(button(wrapper).attributes('aria-label')).toBe('Copy to clipboard');
    expect(button(wrapper).classes()).toContain('fr-copy-field__button--shown');
  });

  it('copies the whole text, then shows and announces that it did, for 2 seconds', async () => {
    vi.useFakeTimers();
    const writeText = stubClipboard();
    const wrapper = mountField({ truncate: true });

    await click(wrapper);

    expect(writeText).toHaveBeenCalledWith(HASH);
    expect(button(wrapper).attributes('aria-label')).toBe('Copied');
    expect(button(wrapper).find('.mdi-check').exists()).toBe(true);
    expect(button(wrapper).classes()).toEqual(
      expect.arrayContaining(['text-success', 'fr-copy-field__button--shown']),
    );
    expect(announced(wrapper)).toBe('Copied');

    vi.advanceTimersByTime(1999);
    await nextTick();
    expect(announced(wrapper)).toBe('Copied');

    vi.advanceTimersByTime(1);
    await nextTick();
    expect(button(wrapper).attributes('aria-label')).toBe('Copy to clipboard');
    expect(button(wrapper).classes()).not.toContain('fr-copy-field__button--shown');
    expect(announced(wrapper)).toBe('');
  });

  it('shows and announces a failed copy, when the browser refuses', async () => {
    stubClipboard(new Error('Denied'));
    const wrapper = mountField();

    await click(wrapper);

    expect(button(wrapper).attributes('aria-label')).toBe('Copy failed');
    expect(button(wrapper).find('.mdi-alert-circle-outline').exists()).toBe(true);
    expect(button(wrapper).classes()).toEqual(
      expect.arrayContaining(['text-error', 'fr-copy-field__button--shown']),
    );
    expect(announced(wrapper)).toBe('Copy failed');
  });

  it('fails the same way where there is no clipboard at all', async () => {
    const wrapper = mountField();

    await click(wrapper);

    expect(announced(wrapper)).toBe('Copy failed');
  });

  it('starts the 2 seconds again on a second click', async () => {
    vi.useFakeTimers();
    stubClipboard();
    const wrapper = mountField();

    await click(wrapper);
    vi.advanceTimersByTime(1500);
    await click(wrapper);
    vi.advanceTimersByTime(1500);
    await nextTick();

    expect(announced(wrapper)).toBe('Copied');
  });

  it('stops the reset when unmounted', async () => {
    vi.useFakeTimers();
    stubClipboard();
    const wrapper = mountField();
    await click(wrapper);

    wrapper.unmount();

    expect(vi.getTimerCount()).toBe(0);
  });

  it('shortens long text to its first 6 and last 4 characters, reading out the whole text', () => {
    const wrapper = mountField({ truncate: true });

    expect(shown(wrapper)).toBe('a1b2c3…g7h8');
    expect(wrapper.find('.fr-copy-field__text').attributes('aria-hidden')).toBe('true');
    expect(wrapper.find('.d-sr-only:not([aria-live])').text()).toBe(HASH);
  });

  it.each([
    [{ startLength: 2, endLength: 3 }, 'a1…7h8'],
    [{ startLength: 4, endLength: 0 }, 'a1b2…'],
    [{ startLength: 8, endLength: 8 }, HASH],
  ])('shortens with %j to %s', (lengths, text) => {
    expect(shown(mountField({ truncate: true, ...lengths }))).toBe(text);
  });

  it('shows the whole text in a tooltip, only when it is shortened', async () => {
    const shortened = mountField({ truncate: true, tooltip: true });
    const whole = mountField({ tooltip: true });

    expect(shortened.findComponent(VTooltip).props('text')).toBe(HASH);
    expect(shown(shortened)).toBe('a1b2c3…g7h8');
    expect(shortened.find('.fr-copy-field__text').attributes('aria-hidden')).toBe('true');
    expect(whole.findComponent(VTooltip).exists()).toBe(false);
  });

  it("passes through attributes, merging its classes with the caller's", () => {
    const wrapper = mountField({}, { class: 'mb-2', 'data-test': 'hash' });

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['fr-copy-field', 'mb-2']));
    expect(wrapper.attributes('data-test')).toBe('hash');
  });
});

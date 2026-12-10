import { h, nextTick } from 'vue';
import { FrConfirmationDialog, FrDialog } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

/** The dialog renders in an overlay Vuetify moves to document.body, so mount there and read it */
async function mountOpen(
  props: Record<string, unknown> = {},
  slots: Record<string, unknown> = {},
  attrs: Record<string, unknown> = {},
) {
  const wrapper = mountWithVuetify(FrConfirmationDialog, {
    props: { modelValue: true, title: 'Delete the map?', ...props } as never,
    slots: slots as never,
    attrs,
    attachTo: document.body,
  });
  await nextTick();
  return wrapper;
}

const overlay = () => document.querySelector('.v-overlay-container .v-dialog');
const card = () => document.querySelector('.v-overlay-container .v-card');
const button = (name: string) => card()?.querySelector(`.fr-dialog__${name}`) as HTMLButtonElement;

describe('FrConfirmationDialog', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    document.body.innerHTML = '';
  });

  it('is a small, closable FrDialog with Cancel and Confirm', async () => {
    const wrapper = await mountOpen({ subtitle: 'Garden' });
    const dialog = wrapper.findComponent(FrDialog);

    expect(dialog.props()).toMatchObject({
      title: 'Delete the map?',
      subtitle: 'Garden',
      size: 'small',
      closable: true,
      confirmText: 'Confirm',
      confirmColor: 'primary',
    });
    expect(overlay()?.classList).toContain('fr-confirmation-dialog');
    expect(
      [...(card()?.querySelectorAll('.v-card-actions .v-btn') ?? [])].map((b) => b.textContent),
    ).toEqual(['Cancel', 'Confirm']);
  });

  it('shows the message, which describes the dialog, and the slot replaces it', async () => {
    await mountOpen({ message: 'Its beds go with it.' });
    const describedBy = overlay()?.getAttribute('aria-describedby');

    expect(document.getElementById(describedBy!)?.textContent).toBe('Its beds go with it.');
    expect(card()?.querySelector('.v-card-text .fr-confirmation-dialog__message')).not.toBeNull();

    document.body.innerHTML = '';
    await mountOpen({ message: 'Ignored' }, { default: () => h('strong', 'Slotted') });
    const slotted = overlay()?.getAttribute('aria-describedby');
    expect(document.getElementById(slotted!)?.textContent).toBe('Slotted');
  });

  it('passes the button props and id on to FrDialog', async () => {
    const wrapper = await mountOpen({
      id: 'delete-map',
      confirmText: 'Delete',
      cancelText: 'Keep',
      confirmColor: 'danger',
      confirmDisabled: true,
      confirmLoading: true,
      size: 'md',
    });

    expect(wrapper.findComponent(FrDialog).props()).toMatchObject({
      id: 'delete-map',
      confirmText: 'Delete',
      cancelText: 'Keep',
      confirmColor: 'danger',
      confirmDisabled: true,
      confirmLoading: true,
      size: 'md',
    });
    expect(button('confirm').id).toBe('delete-map-confirm');
    expect(button('cancel').id).toBe('delete-map-cancel');
  });

  it('emits confirm and closes, once each, and never cancel', async () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    const onUpdate = vi.fn();
    const onClose = vi.fn();
    await mountOpen({}, {}, { onConfirm, onCancel, onClose, 'onUpdate:modelValue': onUpdate });

    button('confirm').click();
    await nextTick();

    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onUpdate).toHaveBeenCalledExactlyOnceWith(false);
    expect(onCancel).not.toHaveBeenCalled();
  });

  it('closes by itself on confirm without a v-model, and its own close is not a cancel', async () => {
    const onCancel = vi.fn();
    const onClose = vi.fn();
    const wrapper = mountWithVuetify(FrConfirmationDialog, {
      props: { title: 'Delete?' } as never,
      slots: {
        activator: ({ props }: { props: Record<string, unknown> }) =>
          h('button', { class: 'open', ...props }, 'Open'),
      },
      attrs: { onCancel, onClose },
      attachTo: document.body,
    });
    await wrapper.find('.open').trigger('click');
    await nextTick();
    expect(wrapper.findComponent(FrDialog).props('modelValue')).toBe(true);

    button('confirm').click();
    await nextTick();
    await nextTick();

    expect(wrapper.findComponent(FrDialog).props('modelValue')).toBe(false);
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onCancel).not.toHaveBeenCalled();
  });

  it('stays open on confirm when auto-close is off, and the caller closing it is not a cancel', async () => {
    const onUpdate = vi.fn();
    const onCancel = vi.fn();
    const wrapper = await mountOpen(
      { autoClose: false },
      {},
      { onCancel, 'onUpdate:modelValue': onUpdate },
    );

    button('confirm').click();
    await nextTick();
    expect(onUpdate).not.toHaveBeenCalled();

    await wrapper.setProps({ modelValue: false } as never);
    expect(wrapper.findComponent(FrDialog).props('modelValue')).toBe(false);
    expect(onCancel).not.toHaveBeenCalled();
  });

  it.each(['cancel', 'close'])('emits cancel once when %s is pressed, and closes', async (name) => {
    const onCancel = vi.fn();
    const onUpdate = vi.fn();
    await mountOpen({}, {}, { onCancel, 'onUpdate:modelValue': onUpdate });

    button(name).click();
    await nextTick();
    await nextTick();

    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onUpdate).toHaveBeenCalledExactlyOnceWith(false);
  });

  it('emits cancel once when Esc or a click outside closes it', async () => {
    const onCancel = vi.fn();
    const wrapper = await mountOpen({}, {}, { onCancel });

    wrapper.findComponent(FrDialog).vm.$emit('update:modelValue', false);
    await nextTick();

    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('lets other attributes fall through onto FrDialog', async () => {
    const wrapper = await mountOpen({}, {}, { persistent: true });

    expect(wrapper.findComponent(FrDialog).props('persistent')).toBe(true);
  });
});

import { h, nextTick } from 'vue';
import { VBtn, VDialog } from 'vuetify/components';
import { FrBtn, FrDialog, frDialogWidths } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

/** The dialog renders in an overlay Vuetify moves to document.body, so mount there and read it */
async function mountOpen(
  props: Record<string, unknown> = {},
  slots: Record<string, unknown> = {},
  attrs: Record<string, unknown> = {},
) {
  const wrapper = mountWithVuetify(FrDialog, {
    props: { modelValue: true, ...props } as never,
    slots: slots as never,
    attrs,
    attachTo: document.body,
  });
  await nextTick();
  return wrapper;
}

const card = () => document.querySelector('.v-overlay-container .v-card');
const overlay = () => document.querySelector('.v-overlay-container .v-dialog');

describe('FrDialog', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    document.body.innerHTML = '';
  });

  it('renders one VDialog, marked fr-dialog, holding a card', async () => {
    const wrapper = await mountOpen();

    expect(wrapper.findAllComponents(VDialog)).toHaveLength(1);
    expect(overlay()?.classList).toContain('fr-dialog');
    expect(card()).not.toBeNull();
  });

  it('stays closed without a v-model, until its activator opens it', async () => {
    const wrapper = mountWithVuetify(FrDialog, {
      slots: {
        activator: ({ props }: { props: Record<string, unknown> }) =>
          h('button', { class: 'open', ...props }, 'Open'),
      },
      attachTo: document.body,
    });
    await nextTick();
    expect(card()).toBeNull();

    await wrapper.find('.open').trigger('click');
    await nextTick();

    expect(card()).not.toBeNull();
  });

  it('shows the title and subtitle in the header', async () => {
    await mountOpen({ title: 'Edit planting', subtitle: 'Tomato, bed 3' });

    expect(card()?.querySelector('.v-card-title')?.textContent).toBe('Edit planting');
    expect(card()?.querySelector('.v-card-subtitle')?.textContent).toBe('Tomato, bed 3');
  });

  it('renders no header without a title, subtitle or close button', async () => {
    await mountOpen();

    expect(card()?.querySelector('.v-card-item')).toBeNull();
  });

  it('leaves out whichever of the title and subtitle is missing', async () => {
    await mountOpen({ subtitle: 'Only a subtitle' });

    expect(card()?.querySelector('.v-card-title')).toBeNull();
    expect(card()?.querySelector('.v-card-subtitle')?.textContent).toBe('Only a subtitle');
  });

  it('puts the default slot in the card text', async () => {
    await mountOpen({}, { default: () => h('p', { class: 'body' }, 'Harvest it?') });

    expect(card()?.querySelector('.v-card-text .body')?.textContent).toBe('Harvest it?');
  });

  it('puts the actions slot after a spacer, and has no actions without it', async () => {
    await mountOpen({}, { actions: () => h('button', { class: 'save' }, 'Save') });
    const actions = card()?.querySelector('.v-card-actions');

    expect(actions?.firstElementChild?.classList).toContain('v-spacer');
    expect(actions?.querySelector('.save')?.textContent).toBe('Save');

    document.body.innerHTML = '';
    await mountOpen();
    expect(card()?.querySelector('.v-card-actions')).toBeNull();
  });

  it('makes the buttons in actions primary text buttons, unless they say otherwise', async () => {
    const wrapper = await mountOpen(
      {},
      {
        actions: () => [h(FrBtn, () => 'Save'), h(FrBtn, { color: 'danger' }, () => 'Delete')],
      },
    );
    const [save, remove] = wrapper.findAllComponents(VBtn).map((b) => b.classes());

    expect(save).toEqual(expect.arrayContaining(['text-primary', 'v-btn--variant-text']));
    expect(remove).toEqual(expect.arrayContaining(['text-error', 'v-btn--variant-text']));
  });

  it('puts actions-start on the left, before the spacer, and builds the actions for it alone', async () => {
    await mountOpen(
      { confirmText: 'Save' },
      { 'actions-start': () => h(FrBtn, { class: 'delete' }, () => 'Delete') },
    );
    const children = [...(card()?.querySelector('.v-card-actions')?.children ?? [])];

    expect(
      children.map((el) => (el.classList.contains('v-spacer') ? 'spacer' : el.textContent)),
    ).toEqual(['Delete', 'spacer', 'Cancel', 'Save']);
    expect(children[0]?.classList).toContain('text-primary');

    document.body.innerHTML = '';
    await mountOpen({}, { 'actions-start': () => h('button', 'Delete') });
    expect(card()?.querySelector('.v-card-actions')?.textContent).toBe('Delete');
  });

  it('builds a red Cancel and a primary confirm button, in that order, after the slot', async () => {
    await mountOpen(
      { cancelText: 'Cancel', confirmText: 'Save' },
      { actions: () => h(FrBtn, { class: 'extra' }, () => 'Reset') },
    );
    const buttons = [...(card()?.querySelectorAll('.v-card-actions .v-btn') ?? [])];

    expect(buttons.map((b) => b.textContent)).toEqual(['Reset', 'Cancel', 'Save']);
    expect(buttons[1]?.classList).toContain('fr-dialog__cancel');
    expect(buttons[1]?.classList).toContain('text-error');
    expect(buttons[2]?.classList).toContain('fr-dialog__confirm');
    expect(buttons[2]?.classList).toContain('text-primary');
    expect(buttons[2]?.classList).toContain('v-btn--variant-text');
  });

  it('brings a Cancel button with confirm-text, unless hide-cancel', async () => {
    await mountOpen({ confirmText: 'Save' });
    expect(
      [...(card()?.querySelectorAll('.v-card-actions .v-btn') ?? [])].map((b) => b.textContent),
    ).toEqual(['Cancel', 'Save']);

    document.body.innerHTML = '';
    await mountOpen({ confirmText: 'OK', hideCancel: true });
    expect(
      [...(card()?.querySelectorAll('.v-card-actions .v-btn') ?? [])].map((b) => b.textContent),
    ).toEqual(['OK']);

    document.body.innerHTML = '';
    await mountOpen({ cancelText: 'Close' });
    expect(
      [...(card()?.querySelectorAll('.v-card-actions .v-btn') ?? [])].map((b) => b.textContent),
    ).toEqual(['Close']);
  });

  it('is a modal dialog named by fr-dialog__title, marked fr-dialog--open only while open', async () => {
    const wrapper = await mountOpen({ title: 'Edit planting', subtitle: 'Bed 3' });
    const dialog = document.querySelector<HTMLElement>('[role="dialog"]')!;
    const titleId = dialog.getAttribute('aria-labelledby')!;

    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.classList).toContain('fr-dialog--open');
    expect(document.getElementById(titleId)!.classList).toContain('fr-dialog__title');
    expect(document.getElementById(titleId)!.textContent).toContain('Edit planting');

    await wrapper.setProps({ modelValue: false } as never);
    await nextTick();

    // At once: the dialog itself leaves the page only after its exit animation
    expect(dialog.classList).not.toContain('fr-dialog--open');
  });

  it('closes on Cancel, emitting cancel and then close', async () => {
    const calls: string[] = [];
    const wrapper = await mountOpen(
      { cancelText: 'Cancel' },
      {},
      {
        'onUpdate:modelValue': (open: boolean) => {
          calls.push(`update ${open}`);
          void wrapper.setProps({ modelValue: open } as never);
        },
        onCancel: () => calls.push('cancel'),
        onClose: () => calls.push('close'),
      },
    );

    (card()?.querySelector('.fr-dialog__cancel') as HTMLElement).click();
    await nextTick();
    await nextTick();

    expect(calls).toEqual(['cancel', 'update false', 'close']);
  });

  it('emits confirm and stays open, leaving the caller to close it', async () => {
    const onUpdate = vi.fn();
    const onConfirm = vi.fn();
    await mountOpen({ confirmText: 'Save' }, {}, { 'onUpdate:modelValue': onUpdate, onConfirm });

    (card()?.querySelector('.fr-dialog__confirm') as HTMLElement).click();
    await nextTick();

    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onUpdate).not.toHaveBeenCalled();
  });

  it('colours, disables and loads the confirm button as told', async () => {
    const onConfirm = vi.fn();
    await mountOpen(
      { confirmText: 'Delete', confirmColor: 'danger', confirmDisabled: true },
      {},
      { onConfirm },
    );
    const confirm = card()?.querySelector('.fr-dialog__confirm') as HTMLButtonElement;

    expect(confirm.classList).toContain('text-error');
    expect(confirm.disabled).toBe(true);
    confirm.click();
    expect(onConfirm).not.toHaveBeenCalled();

    document.body.innerHTML = '';
    await mountOpen({ confirmText: 'Save', confirmLoading: true });
    expect(card()?.querySelector('.fr-dialog__confirm')?.classList).toContain('v-btn--loading');
  });

  it('makes Cancel neutral when the confirm button is red', async () => {
    await mountOpen({ cancelText: 'Cancel', confirmText: 'Delete', confirmColor: 'danger' });
    const cancel = card()?.querySelector('.fr-dialog__cancel');

    expect(cancel?.classList).not.toContain('text-error');
    expect(cancel?.className).not.toMatch(/\btext-(primary|secondary|success|warning|info)\b/);
    expect(card()?.querySelector('.fr-dialog__confirm')?.classList).toContain('text-error');
  });

  it('has a close FrBtn when closable, which closes it through v-model', async () => {
    const onUpdate = vi.fn();
    const wrapper = await mountOpen(
      { title: 'Edit', closable: true },
      {},
      { 'onUpdate:modelValue': onUpdate },
    );
    const close = wrapper.findAllComponents(FrBtn).at(0);

    expect(close?.findComponent(VBtn).props('icon')).toBe('$close');
    expect(card()?.querySelector('.v-card-item__append .fr-dialog__close')).not.toBeNull();
    expect(close?.attributes('aria-label')).toBe('Close');

    await close?.trigger('click');

    expect(onUpdate).toHaveBeenLastCalledWith(false);
  });

  it('closes itself with the close button when there is no v-model', async () => {
    const wrapper = mountWithVuetify(FrDialog, {
      props: { closable: true },
      slots: {
        activator: ({ props }: { props: Record<string, unknown> }) =>
          h('button', { class: 'open', ...props }, 'Open'),
      },
      attachTo: document.body,
    });
    await wrapper.find('.open').trigger('click');
    await nextTick();

    await wrapper.findComponent(FrBtn).trigger('click');
    await nextTick();

    expect(wrapper.findComponent(VDialog).props('modelValue')).toBe(false);
  });

  it('shows a header for a close button alone', async () => {
    await mountOpen({ closable: true });

    expect(card()?.querySelector('.v-card-item .fr-dialog__close')).not.toBeNull();
  });

  it('puts dividers under the header and above the actions', async () => {
    await mountOpen({ title: 'Edit', dividers: true }, { actions: () => h('button', 'Save') });
    const children = [...(card()?.children ?? [])].map((el) => el.classList[0]);

    expect(children.filter((c) => c !== 'v-card__loader' && c !== 'v-card__underlay')).toEqual([
      'v-card-item',
      'v-divider',
      'v-card-text',
      'v-divider',
      'v-card-actions',
    ]);
  });

  it('puts no divider where there is no header or no actions', async () => {
    await mountOpen({ dividers: true });

    expect(card()?.querySelector('.v-divider')).toBeNull();
  });

  it.each([
    ['small', 420],
    ['medium', 560],
    ['large', 800],
    ['x-large', 1140],
    ['sm', 420],
    ['md', 560],
    ['lg', 800],
    ['xl', 1140],
  ] as const)('caps a %s dialog at %ipx', async (size, width) => {
    const wrapper = await mountOpen({ size });

    expect(wrapper.findComponent(VDialog).props('maxWidth')).toBe(width);
    expect(wrapper.findComponent(VDialog).props('width')).toBeUndefined();
    expect(frDialogWidths[size]).toBe(width);
  });

  it('is medium by default, and max-width overrides the size', async () => {
    const plain = await mountOpen();
    expect(plain.findComponent(VDialog).props('maxWidth')).toBe(560);

    document.body.innerHTML = '';
    const wide = await mountOpen({ size: 'lg', maxWidth: '50vw' });
    expect(wide.findComponent(VDialog).props('maxWidth')).toBe('50vw');
  });

  it('fits its content when auto, capped only by max-width', async () => {
    const auto = await mountOpen({ size: 'auto' });
    expect(auto.findComponent(VDialog).props()).toMatchObject({
      width: 'fit-content',
      maxWidth: undefined,
    });

    document.body.innerHTML = '';
    const capped = await mountOpen({ size: 'auto', maxWidth: 900 });
    expect(capped.findComponent(VDialog).props('maxWidth')).toBe(900);
  });

  it('passes persistent and scrollable to the dialog, off by default', async () => {
    const plain = await mountOpen();
    expect(plain.findComponent(VDialog).props()).toMatchObject({
      persistent: false,
      scrollable: false,
    });

    document.body.innerHTML = '';
    const set = await mountOpen({ persistent: true, scrollable: true });
    expect(set.findComponent(VDialog).props()).toMatchObject({
      persistent: true,
      scrollable: true,
    });
  });

  it('sets its id on the card', async () => {
    await mountOpen({ id: 'edit-planting' });

    expect(card()?.id).toBe('edit-planting');
  });

  it('passes other VDialog props through', async () => {
    const wrapper = await mountOpen({}, {}, { fullscreen: true });

    expect(wrapper.findComponent(VDialog).props('fullscreen')).toBe(true);
    expect(overlay()?.classList).toContain('v-dialog--fullscreen');
  });

  it('names the dialog by its title block, and lets the title slot replace it', async () => {
    await mountOpen({ title: 'Edit planting', subtitle: 'Tomato' });
    const labelledBy = overlay()?.getAttribute('aria-labelledby');

    expect(overlay()?.getAttribute('role')).toBe('dialog');
    expect(labelledBy).toBeTruthy();
    expect(document.getElementById(labelledBy!)?.textContent).toBe('Edit plantingTomato');
    expect(card()?.querySelector('.v-card-title')?.classList).toContain('text-wrap');

    document.body.innerHTML = '';
    await mountOpen({ title: 'Ignored' }, { title: () => h('strong', 'Slot title') });
    const slotted = overlay()?.getAttribute('aria-labelledby');
    expect(document.getElementById(slotted!)?.textContent).toBe('Slot title');
    expect(card()?.querySelector('.v-card-title')).toBeNull();
  });

  it('has no accessible name without a title', async () => {
    await mountOpen({ closable: true });

    expect(overlay()?.hasAttribute('aria-labelledby')).toBe(false);
    expect(card()?.querySelector('.fr-dialog__title')).toBeNull();
  });

  it('puts the header slot under the title, above the divider', async () => {
    await mountOpen(
      { title: 'Pick a plant', dividers: true },
      { header: () => h('input', { class: 'search' }) },
    );
    const children = [...(card()?.children ?? [])]
      .map((el) => el.classList[0])
      .filter((c) => c !== 'v-card__loader' && c !== 'v-card__underlay');

    expect(children).toEqual(['v-card-item', 'fr-dialog__header', 'v-divider', 'v-card-text']);
    expect(card()?.querySelector('.fr-dialog__header .search')).not.toBeNull();
    expect(card()?.querySelector('.fr-dialog__header')?.classList).not.toContain('pt-4');
  });

  it('pads the header slot on top when there is no title above it', async () => {
    await mountOpen({ dividers: true }, { header: () => h('input') });

    expect(card()?.querySelector('.fr-dialog__header')?.classList).toContain('pt-4');
    expect(card()?.querySelector('.v-divider')).not.toBeNull();
  });

  it('gives its buttons ids from its own, and none without one', async () => {
    await mountOpen({ id: 'edit', closable: true, confirmText: 'Save' });

    expect(card()?.querySelector('.fr-dialog__close')?.id).toBe('edit-close');
    expect(card()?.querySelector('.fr-dialog__cancel')?.id).toBe('edit-cancel');
    expect(card()?.querySelector('.fr-dialog__confirm')?.id).toBe('edit-confirm');

    document.body.innerHTML = '';
    await mountOpen({ closable: true, confirmText: 'Save' });
    expect(card()?.querySelector('.fr-dialog__close')?.hasAttribute('id')).toBe(false);
    expect(card()?.querySelector('.fr-dialog__confirm')?.hasAttribute('id')).toBe(false);
  });

  it('locks itself while the confirm button loads', async () => {
    const wrapper = await mountOpen({ closable: true, confirmText: 'Save', confirmLoading: true });

    expect(wrapper.findComponent(VDialog).props('persistent')).toBe(true);
    expect((card()?.querySelector('.fr-dialog__cancel') as HTMLButtonElement).disabled).toBe(true);
    expect((card()?.querySelector('.fr-dialog__close') as HTMLButtonElement).disabled).toBe(true);

    await wrapper.setProps({ confirmLoading: false } as never);
    expect(wrapper.findComponent(VDialog).props('persistent')).toBe(false);
    expect((card()?.querySelector('.fr-dialog__cancel') as HTMLButtonElement).disabled).toBe(false);
  });

  it('emits close however it closes, the caller included, and not when opening', async () => {
    const onClose = vi.fn();
    const wrapper = mountWithVuetify(FrDialog, {
      props: { modelValue: false } as never,
      attrs: { onClose },
      attachTo: document.body,
    });

    await wrapper.setProps({ modelValue: true } as never);
    expect(onClose).not.toHaveBeenCalled();

    await wrapper.setProps({ modelValue: false } as never);
    expect(onClose).toHaveBeenCalledTimes(1);

    await wrapper.setProps({ modelValue: true } as never);
    wrapper.findComponent(VDialog).vm.$emit('update:modelValue', false);
    await nextTick();
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('hands focus back to whatever had it when v-model opened it', async () => {
    const opener = document.createElement('button');
    document.body.append(opener);
    opener.focus();
    const wrapper = mountWithVuetify(FrDialog, {
      props: { modelValue: false } as never,
      attachTo: document.body,
    });
    await wrapper.setProps({ modelValue: true } as never);
    (document.activeElement as HTMLElement).blur();

    await wrapper.setProps({ modelValue: false } as never);
    wrapper.findComponent(VDialog).vm.$emit('afterLeave');

    expect(document.activeElement).toBe(opener);
  });

  it('leaves focus alone when the caller moved it elsewhere, or the opener is gone', async () => {
    const opener = document.createElement('button');
    const elsewhere = document.createElement('input');
    document.body.append(opener, elsewhere);
    opener.focus();
    const wrapper = mountWithVuetify(FrDialog, {
      props: { modelValue: false } as never,
      attachTo: document.body,
    });
    await wrapper.setProps({ modelValue: true } as never);
    elsewhere.focus();
    await wrapper.setProps({ modelValue: false } as never);
    wrapper.findComponent(VDialog).vm.$emit('afterLeave');
    expect(document.activeElement).toBe(elsewhere);

    (document.activeElement as HTMLElement).blur();
    opener.focus();
    await wrapper.setProps({ modelValue: true } as never);
    opener.remove();
    await wrapper.setProps({ modelValue: false } as never);
    wrapper.findComponent(VDialog).vm.$emit('afterLeave');
    expect(document.activeElement).toBe(document.body);
  });

  it('hands focus back when it is still inside the closed card', async () => {
    const opener = document.createElement('button');
    document.body.append(opener);
    opener.focus();
    const wrapper = mountWithVuetify(FrDialog, {
      props: { modelValue: false, confirmText: 'Save' } as never,
      attachTo: document.body,
    });
    await wrapper.setProps({ modelValue: true } as never);
    (card()?.querySelector('.fr-dialog__confirm') as HTMLElement).focus();

    await wrapper.setProps({ modelValue: false } as never);
    wrapper.findComponent(VDialog).vm.$emit('afterLeave');

    expect(document.activeElement).toBe(opener);
  });

  it('leaves focus to VDialog when an activator opened it', async () => {
    const wrapper = mountWithVuetify(FrDialog, {
      slots: {
        activator: ({ props }: { props: Record<string, unknown> }) =>
          h('button', { class: 'open', ...props }, 'Open'),
      },
      attachTo: document.body,
    });
    const other = document.createElement('button');
    document.body.append(other);
    other.focus();
    await wrapper.find('.open').trigger('click');
    await nextTick();
    (document.activeElement as HTMLElement).blur();

    wrapper.findComponent(VDialog).vm.$emit('afterLeave');

    expect(document.activeElement).not.toBe(other);
  });
});

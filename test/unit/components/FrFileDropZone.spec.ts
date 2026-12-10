import type { VueWrapper } from '@vue/test-utils';
import { h } from 'vue';
import { FrFieldGroup, FrFileDropZone } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

function mountZone(props: Record<string, unknown> = {}, options: Record<string, unknown> = {}) {
  return mountWithVuetify(FrFileDropZone, { props: { id: 'photos', ...props }, ...options });
}

const area = (wrapper: VueWrapper) => wrapper.find('.fr-file-drop-zone__area');
const input = (wrapper: VueWrapper) => wrapper.find('input');

const photo = new File(['a'], 'bed.jpg', { type: 'image/jpeg' });
const plan = new File(['b'], 'plan.png', { type: 'image/png' });

/** A FileList as the browser hands one over */
function fileList(...files: File[]): FileList {
  const list = Object.assign([...files], { item: (at: number) => files[at] ?? null });
  return list as unknown as FileList;
}

async function dropOn(wrapper: VueWrapper, ...files: File[]) {
  await area(wrapper).trigger('drop', { dataTransfer: { files: fileList(...files) } });
}

async function pickIn(wrapper: VueWrapper, ...files: File[]) {
  const element = input(wrapper).element as HTMLInputElement;
  Object.defineProperty(element, 'files', { value: fileList(...files), configurable: true });
  await input(wrapper).trigger('change');
}

describe('FrFileDropZone', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('is an FrFieldGroup marked fr-file-drop-zone, labelling its file input', () => {
    const wrapper = mountZone({ label: 'Photos', description: 'Of the beds' });

    expect(wrapper.findComponent(FrFieldGroup).exists()).toBe(true);
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['fr-field-group', 'field-group', 'fr-file-drop-zone']),
    );
    expect(wrapper.find('label').attributes('for')).toBe('photos');
    expect(input(wrapper).attributes()).toMatchObject({ id: 'photos', type: 'file' });
    expect(wrapper.text()).toContain('Of the beds');
  });

  it('generates an id for the input when not given one', () => {
    const wrapper = mountWithVuetify(FrFileDropZone, { props: { label: 'Photos' } });

    expect(input(wrapper).attributes('id')).toBeTruthy();
  });

  it('shows the icon, the prompt and the hint in the area', () => {
    const wrapper = mountZone({ hint: 'JPEG or PNG, up to 5MB' });

    expect(wrapper.find('.fr-file-drop-zone__icon').classes()).toContain(
      'mdi-cloud-upload-outline',
    );
    expect(wrapper.find('.fr-file-drop-zone__prompt').text()).toBe('Click or drag files here');
    expect(wrapper.find('#photos-hint').text()).toBe('JPEG or PNG, up to 5MB');
  });

  it('takes its own prompt and icon, and draws no hint without one', () => {
    const wrapper = mountZone({ prompt: 'Drop photos', icon: 'mdi-camera' });

    expect(wrapper.find('.fr-file-drop-zone__prompt').text()).toBe('Drop photos');
    expect(wrapper.find('.fr-file-drop-zone__icon').classes()).toContain('mdi-camera');
    expect(wrapper.find('.fr-file-drop-zone__hint').exists()).toBe(false);
  });

  it('points the input at its description, messages and hint', () => {
    const wrapper = mountZone({ label: 'Photos', description: 'Of the beds', hint: 'JPEG' });

    expect(input(wrapper).attributes('aria-describedby')).toBe(
      'photos-description photos-messages photos-hint',
    );
  });

  it('offers the accepted types, one file or many', async () => {
    const wrapper = mountZone({ accept: '.jpg, .png' });

    expect(input(wrapper).attributes('accept')).toBe('.jpg, .png');
    expect(input(wrapper).attributes('multiple')).toBeUndefined();
    await wrapper.setProps({ multiple: true });
    expect(input(wrapper).attributes('multiple')).toBeDefined();
  });

  it('emits add with the first picked file alone, and clears the input', async () => {
    const wrapper = mountZone();

    await pickIn(wrapper, photo, plan);

    expect(wrapper.emitted('add')).toEqual([[[photo]]]);
    expect((input(wrapper).element as HTMLInputElement).value).toBe('');
  });

  it('emits add with every picked file with multiple', async () => {
    const wrapper = mountZone({ multiple: true });

    await pickIn(wrapper, photo, plan);

    expect(wrapper.emitted('add')).toEqual([[[photo, plan]]]);
  });

  it('emits nothing when the picker is cancelled', async () => {
    const wrapper = mountZone();

    await pickIn(wrapper);

    expect(wrapper.emitted('add')).toBeUndefined();
  });

  it('emits add with dropped files, unfiltered by accept', async () => {
    const wrapper = mountZone({ multiple: true, accept: '.jpg' });

    await dropOn(wrapper, photo, plan);

    expect(wrapper.emitted('add')).toEqual([[[photo, plan]]]);
  });

  it('emits nothing for a drop without files', async () => {
    const wrapper = mountZone();

    await area(wrapper).trigger('drop');

    expect(wrapper.emitted('add')).toBeUndefined();
  });

  it('shows a drag over it, until it leaves or drops, through its children too', async () => {
    const wrapper = mountZone();
    const isOver = () => area(wrapper).classes().includes('fr-file-drop-zone__area--over');

    await area(wrapper).trigger('dragenter');
    await area(wrapper).trigger('dragenter');
    expect(isOver()).toBe(true);
    await area(wrapper).trigger('dragleave');
    expect(isOver()).toBe(true);
    await area(wrapper).trigger('dragleave');
    expect(isOver()).toBe(false);
    await area(wrapper).trigger('dragleave');
    await area(wrapper).trigger('dragenter');
    await area(wrapper).trigger('dragover');
    expect(isOver()).toBe(true);
    await dropOn(wrapper, photo);
    expect(isOver()).toBe(false);
  });

  it('takes no drop and shows no drag while disabled', async () => {
    const wrapper = mountZone({ disabled: true });

    await area(wrapper).trigger('dragenter');
    expect(area(wrapper).classes()).not.toContain('fr-file-drop-zone__area--over');
    await dropOn(wrapper, photo);

    expect(wrapper.emitted('add')).toBeUndefined();
    expect(area(wrapper).classes()).toContain('fr-file-drop-zone__area--disabled');
    expect(input(wrapper).attributes('disabled')).toBeDefined();
  });

  it('shows an error under the area and marks it invalid', () => {
    const wrapper = mountZone({ error: 'Only photos, please' });

    const message = wrapper.find('#photos-messages');
    expect(message.text()).toBe('Only photos, please');
    expect(message.attributes('role')).toBe('alert');
    expect(area(wrapper).classes()).toContain('fr-file-drop-zone__area--invalid');
    expect(input(wrapper).attributes('aria-invalid')).toBe('true');
  });

  it('draws no message or invalid mark without an error', () => {
    const wrapper = mountZone();

    expect(wrapper.find('.fr-file-drop-zone__error').exists()).toBe(false);
    expect(area(wrapper).classes()).not.toContain('fr-file-drop-zone__area--invalid');
    expect(input(wrapper).attributes('aria-invalid')).toBeUndefined();
  });

  it('shows the default slot in the area, where a click does not open the picker', async () => {
    const wrapper = mountZone(
      {},
      { slots: { default: () => h('span', { class: 'chip' }, 'bed.jpg') } },
    );
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });

    wrapper.find('.fr-file-drop-zone__files .chip').element.dispatchEvent(click);

    expect(click.defaultPrevented).toBe(true);
  });

  it('draws no files area without the slot', () => {
    expect(mountZone().find('.fr-file-drop-zone__files').exists()).toBe(false);
  });

  it('puts class and style on the group and the other attributes on the input', () => {
    const wrapper = mountZone({ width: 320 }, { attrs: { class: 'mb-4', 'data-test': 'photos' } });

    expect(wrapper.classes()).toContain('mb-4');
    expect((wrapper.element as HTMLElement).style.width).toBe('320px');
    expect(input(wrapper).attributes('data-test')).toBe('photos');
  });
});

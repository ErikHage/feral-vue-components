import { enableAutoUnmount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { VDialog, VImg, VTooltip } from 'vuetify/components';
import { FrDialog, FrGrid, FrImageGallery, type FrImageGalleryImage } from '../../../src';
import { mountWithVuetify } from '../helpers/mount';

const images: FrImageGalleryImage[] = [
  { src: '/flock.jpg', caption: 'The merged flock' },
  { src: '/hens.jpg', caption: 'My original 4 hens' },
  { src: '/chicks.jpg', caption: '2 week old chicks!' },
];

/** The dialog renders in an overlay Vuetify moves to document.body, so mount there */
function mountGallery(props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) {
  return mountWithVuetify(FrImageGallery, {
    props: { images, label: 'Chickens', ...props } as never,
    attrs,
    attachTo: document.body,
  });
}

const card = () => document.querySelector<HTMLElement>('.v-overlay-container .v-card');
const shown = () => card()?.querySelector('figure img')?.getAttribute('src');
const caption = () => card()?.querySelector('figcaption')?.textContent;
const controls = () => card()?.querySelector('.fr-image-gallery__controls');
const announced = () => card()?.querySelector('[aria-live="polite"]')?.textContent;

async function openAt(wrapper: ReturnType<typeof mountGallery>, at: number) {
  await wrapper.findAll('.fr-image-gallery__thumb')[at]!.trigger('click');
  await nextTick();
  // VImg loads its image once it has a src; settle that render too
  await nextTick();
}

function press(key: string) {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
  card()!.dispatchEvent(event);
  return event;
}

// An open gallery listens on the document: unmount each one, so it can't answer the next test's keys
enableAutoUnmount(afterEach);

describe('FrImageGallery', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    document.body.innerHTML = '';
  });

  it('is a list of thumbnails named by label, in an FrGrid of min-thumb-width columns', () => {
    const wrapper = mountGallery();
    const grid = wrapper.findComponent(FrGrid);

    expect(grid.classes()).toContain('fr-image-gallery');
    expect(grid.attributes('role')).toBe('list');
    expect(grid.attributes('aria-label')).toBe('Chickens');
    expect(grid.props('minItemWidth')).toBe(160);
    expect(wrapper.findAll('[role="listitem"]')).toHaveLength(3);
    expect(card()).toBeNull();
  });

  it('makes each thumbnail a button named by its caption, its photo cropped to the ratio', () => {
    const wrapper = mountGallery({ aspectRatio: 4 / 3, minThumbWidth: 200 });
    const thumbs = wrapper.findAll('.fr-image-gallery__thumb');

    expect(wrapper.findComponent(FrGrid).props('minItemWidth')).toBe(200);
    expect(thumbs.map((thumb) => thumb.attributes('aria-label'))).toEqual(
      images.map(({ caption }) => caption),
    );
    expect(thumbs[0]!.element.tagName).toBe('BUTTON');
    expect(thumbs[0]!.attributes('type')).toBe('button');
    const image = thumbs[1]!.findComponent(VImg);
    expect(image.props()).toMatchObject({
      src: '/hens.jpg',
      alt: 'My original 4 hens',
      aspectRatio: 4 / 3,
      cover: true,
    });
  });

  it('shows the caption in a tooltip, which does not describe the button a second time', () => {
    const wrapper = mountGallery();
    const tooltips = wrapper.findAllComponents(VTooltip);

    expect(tooltips.map((tooltip) => tooltip.props('text'))).toEqual(
      images.map(({ caption }) => caption),
    );
    expect(wrapper.find('.fr-image-gallery__thumb').attributes('aria-describedby')).toBeUndefined();
  });

  it('opens the picked photo whole, titled by label, with its caption and n of m', async () => {
    const wrapper = mountGallery();
    await openAt(wrapper, 1);

    expect(card()?.querySelector('.v-card-title')?.textContent).toBe('Chickens');
    expect(wrapper.findComponent(FrDialog).props()).toMatchObject({
      size: 'large',
      closable: true,
    });
    const photo = wrapper.findAllComponents(VImg).at(-1)!;
    expect(photo.props()).toMatchObject({
      src: '/hens.jpg',
      alt: 'My original 4 hens',
      maxHeight: 'min(70vh, calc(100dvh - 220px))',
      cover: false,
    });
    expect(caption()).toBe('My original 4 hens');
    expect(controls()?.textContent).toContain('2 of 3');
    expect(announced()).toBe('');
  });

  it('steps through the photos with its buttons, wrapping at both ends, and says so', async () => {
    const wrapper = mountGallery();
    await openAt(wrapper, 2);

    const next = card()!.querySelector<HTMLElement>('.fr-image-gallery__next')!;
    const previous = card()!.querySelector<HTMLElement>('.fr-image-gallery__previous')!;
    expect(next.getAttribute('aria-label')).toBe('Next photo');
    expect(previous.getAttribute('aria-label')).toBe('Previous photo');

    next.click();
    await nextTick();
    expect(caption()).toBe('The merged flock');
    expect(shown()).toBe('/flock.jpg');
    expect(controls()?.textContent).toContain('1 of 3');
    expect(announced()).toBe('The merged flock, 1 of 3');

    previous.click();
    await nextTick();
    expect(caption()).toBe('2 week old chicks!');
    expect(announced()).toBe('2 week old chicks!, 3 of 3');
  });

  it('steps with the Left and Right arrow keys, and leaves other keys alone', async () => {
    const wrapper = mountGallery();
    await openAt(wrapper, 0);

    const left = press('ArrowLeft');
    await nextTick();
    expect(left.defaultPrevented).toBe(true);
    expect(caption()).toBe('2 week old chicks!');

    press('ArrowRight');
    press('ArrowRight');
    await nextTick();
    expect(caption()).toBe('My original 4 hens');

    const other = press('ArrowDown');
    await nextTick();
    expect(other.defaultPrevented).toBe(false);
    expect(caption()).toBe('My original 4 hens');
  });

  it('takes the arrow keys before focus has moved into the dialog, and only while open', async () => {
    const wrapper = mountGallery();
    const thumb = wrapper.findAll('.fr-image-gallery__thumb')[0]!.element as HTMLElement;
    thumb.focus();
    await openAt(wrapper, 0);

    thumb.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await nextTick();
    expect(caption()).toBe('My original 4 hens');

    card()!.querySelector<HTMLElement>('.v-card-item button')!.click();
    await nextTick();
    const after = new KeyboardEvent('keydown', {
      key: 'ArrowRight',
      bubbles: true,
      cancelable: true,
    });
    document.body.dispatchEvent(after);
    expect(after.defaultPrevented).toBe(false);
  });

  it('stops listening for keys when it is unmounted open', async () => {
    const wrapper = mountGallery();
    await openAt(wrapper, 0);
    const remove = vi.spyOn(document, 'removeEventListener');

    wrapper.unmount();

    expect(remove).toHaveBeenCalledWith('keydown', expect.any(Function));
    remove.mockRestore();
  });

  it('leaves out the buttons, the count and the arrow keys for a single photo', async () => {
    const wrapper = mountGallery({ images: [images[0]] });
    await openAt(wrapper, 0);

    expect(controls()).toBeFalsy();
    const right = press('ArrowRight');
    expect(right.defaultPrevented).toBe(false);
    expect(caption()).toBe('The merged flock');
  });

  it('starts announcing afresh each time it opens', async () => {
    const wrapper = mountGallery();
    await openAt(wrapper, 0);
    press('ArrowRight');
    await nextTick();
    expect(announced()).toBe('My original 4 hens, 2 of 3');

    card()!.querySelector<HTMLElement>('.v-card-item button')!.click();
    await nextTick();
    await openAt(wrapper, 2);

    expect(announced()).toBe('');
    expect(caption()).toBe('2 week old chicks!');
  });

  it('hands focus back to the thumbnail that opened it when it closes', async () => {
    const wrapper = mountGallery();
    const thumb = wrapper.findAll('.fr-image-gallery__thumb')[1]!;
    (thumb.element as HTMLElement).focus();
    await openAt(wrapper, 1);
    (document.activeElement as HTMLElement).blur();

    card()!.querySelector<HTMLElement>('.v-card-item button')!.click();
    await nextTick();
    wrapper.findComponent(VDialog).vm.$emit('afterLeave');

    expect(document.activeElement).toBe(thumb.element);
  });

  it("puts the caller's attributes on the grid", () => {
    const wrapper = mountGallery({}, { id: 'hobby-chickens', class: 'mt-4' });
    const grid = wrapper.findComponent(FrGrid);

    expect(grid.attributes('id')).toBe('hobby-chickens');
    expect(grid.classes()).toEqual(expect.arrayContaining(['fr-image-gallery', 'mt-4']));
  });
});

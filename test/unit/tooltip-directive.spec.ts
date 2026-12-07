import { createApp, defineComponent, h, nextTick, ref, withDirectives } from 'vue';
import { Tooltip } from 'vuetify/directives';
import { vFrTooltip, type FrTooltipValue } from '../../src';
import { FeralComponents } from '../../src/plugin';
import { mountWithVuetify } from './helpers/mount';

/** A button with v-fr-tooltip bound to the value, which the returned ref changes */
async function mountButton(initial: FrTooltipValue, arg?: string) {
  const value = ref<FrTooltipValue>(initial);
  const Host = defineComponent({
    render: () => withDirectives(h('button', 'Save'), [[vFrTooltip, value.value, arg]]),
  });
  const wrapper = mountWithVuetify(Host, { attachTo: document.body });
  // Vuetify renders the tooltip's activator props a tick after the directive mounts it
  await nextTick();
  return { wrapper, value };
}

describe('v-fr-tooltip', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it("puts Vuetify's tooltip on the element, describing it", async () => {
    const { wrapper } = await mountButton('Saves the planting');
    const id = wrapper.attributes('aria-describedby');

    expect(id).toMatch(/^fr-tooltip-[0-9]+$/);
  });

  it('gives each element a tooltip id of its own, kept as the text changes', async () => {
    const first = await mountButton('Save');
    const second = await mountButton('Delete');
    const id = first.wrapper.attributes('aria-describedby');

    expect(id).not.toBe(second.wrapper.attributes('aria-describedby'));
    expect(document.getElementById(id!)?.textContent).toBe('Save');

    first.value.value = 'Saving';
    await nextTick();

    expect(first.wrapper.attributes('aria-describedby')).toBe(id);
  });

  it.each([null, undefined, '', { text: '' }, { text: null }])(
    'shows no tooltip for %j',
    async (value) => {
      const { wrapper } = await mountButton(value);

      expect(wrapper.attributes('aria-describedby')).toBeUndefined();
    },
  );

  it.each([
    ['text', 'Save', { text: 'Save', location: undefined }],
    ['a number', 0, { text: '0', location: undefined }],
    ['no text', null, { text: '', location: undefined }],
    ['text and a location', { text: 'Save', location: 'left' }, { text: 'Save', location: 'left' }],
    ['a numeric text', { text: 3 }, { text: '3', location: undefined }],
  ])('hands Vuetify %s as { text, location }', async (_, value, expected) => {
    const mounted = vi.spyOn(Tooltip, 'mounted');

    await mountButton(value as FrTooltipValue);

    expect(mounted.mock.calls[0]?.[1]).toMatchObject({ value: expected });
  });

  it('drops an arg, so the location comes only from the value', async () => {
    const mounted = vi.spyOn(Tooltip, 'mounted');

    await mountButton('Save', 'bottom');

    expect(mounted.mock.calls[0]?.[1].arg).toBeUndefined();
  });

  it('follows the text as it changes, and takes the tooltip away with it', async () => {
    const updated = vi.spyOn(Tooltip, 'updated');
    const { wrapper, value } = await mountButton('Save');

    value.value = { text: 'Saving', location: 'top' };
    await nextTick();

    expect(updated.mock.calls.at(-1)?.[1]).toMatchObject({
      value: { text: 'Saving', location: 'top' },
    });

    value.value = '';
    await nextTick();

    expect(wrapper.attributes('aria-describedby')).toBeUndefined();
  });

  it('removes the tooltip when the element goes', async () => {
    const unmounted = vi.spyOn(Tooltip, 'unmounted');
    const { wrapper } = await mountButton('Save');

    wrapper.unmount();

    expect(unmounted).toHaveBeenCalledOnce();
  });

  it('is registered as fr-tooltip by FeralComponents', () => {
    const app = createApp({ render: () => null }).use(FeralComponents);

    expect(app.directive('fr-tooltip')).toBe(vFrTooltip);
  });
});

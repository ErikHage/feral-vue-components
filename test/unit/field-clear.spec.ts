import { h } from 'vue';
import { FieldClearIcon } from '../../src/utils/field-clear';
import { mountWithVuetify } from './helpers/mount';

describe('FieldClearIcon', () => {
  const mountIcon = (label: string | undefined, onClick = vi.fn()) =>
    mountWithVuetify({
      render: () => h(FieldClearIcon, { label, actions: { onClick, tabindex: -1 } }),
    });

  it('is named "Clear" and the label', () => {
    expect(mountIcon('Plant').find('.v-icon').attributes('aria-label')).toBe('Clear Plant');
  });

  it('is named "Clear" alone without a label', () => {
    expect(mountIcon(undefined).find('.v-icon').attributes('aria-label')).toBe('Clear');
  });

  it('keeps the tabindex VField gives it', () => {
    expect(mountIcon('Plant').find('.v-icon').attributes('tabindex')).toBe('-1');
  });

  it.each(['Enter', ' '])('clicks on %j', async (key) => {
    const onClick = vi.fn();

    await mountIcon('Plant', onClick).find('.v-icon').trigger('keydown', { key });

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('ignores other keys', async () => {
    const onClick = vi.fn();

    await mountIcon('Plant', onClick).find('.v-icon').trigger('keydown', { key: 'a' });

    expect(onClick).not.toHaveBeenCalled();
  });
});

import { optionItemProps, readOption } from '../../src/utils/field-options';

describe('readOption', () => {
  const basil = { name: 'Basil', family: 'Mint' };

  it('reads a key of an object option', () => {
    expect(readOption(basil, 'family')).toBe('Mint');
  });

  it('calls a function with the option', () => {
    expect(readOption(basil, (plant) => (plant as typeof basil).name.toUpperCase())).toBe('BASIL');
  });

  it.each(['Basil', 7, null, undefined])('reads no key of the plain value %j', (option) => {
    expect(readOption(option, 'family')).toBeUndefined();
  });

  it('reads nothing without a reader', () => {
    expect(readOption(basil, undefined)).toBeUndefined();
  });
});

describe('optionItemProps', () => {
  it('is undefined without a description or disabled reader', () => {
    expect(optionItemProps({})).toBeUndefined();
  });

  it("gives each option's disabled state and description", () => {
    const read = optionItemProps({ optionDisabled: 'sold', optionDescription: 'family' });

    expect(read?.({ sold: 1, family: 'Mint' })).toEqual({ disabled: true, subtitle: 'Mint' });
    expect(read?.('Basil')).toEqual({ disabled: false, subtitle: undefined });
  });
});

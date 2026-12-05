import { REQUIRED_MESSAGE, requiredRules, requiredTickRules } from '../../src/utils/required-rules';

describe('requiredRules', () => {
  it('has no rules for a field that is not required', () => {
    expect(requiredRules(false)).toEqual([]);
  });

  it.each([[''], [null], [undefined], [[]]])('fails %j with the required message', (value) => {
    const [rule] = requiredRules(true);

    expect(rule!(value)).toBe(REQUIRED_MESSAGE);
  });

  it.each([['Basil'], [0], [false], [['a']]])('passes %j', (value) => {
    const [rule] = requiredRules(true);

    expect(rule!(value)).toBe(true);
  });

  it('says the field is required', () => {
    expect(REQUIRED_MESSAGE).toBe('This field is required');
  });
});

describe('requiredTickRules', () => {
  it('has no rules for a box that is not required', () => {
    expect(requiredTickRules(false)).toEqual([]);
  });

  it.each([[false], [null], [[]]])('fails %j with the required message', (value) => {
    const [rule] = requiredTickRules(true);

    expect(rule!(value)).toBe(REQUIRED_MESSAGE);
  });

  it.each([[true], [['terms']]])('passes %j', (value) => {
    const [rule] = requiredTickRules(true);

    expect(rule!(value)).toBe(true);
  });
});

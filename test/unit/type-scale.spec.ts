import { TYPE_SCALE } from '../../src/utils/type-scale';

describe('TYPE_SCALE', () => {
  it('renders headings as their own heading elements', () => {
    for (const level of [1, 2, 3, 4, 5, 6] as const) {
      expect(TYPE_SCALE[`h${level}`].tag).toBe(`h${level}`);
    }
  });

  it('renders the body and subtitle variants as paragraphs, and the small ones as spans', () => {
    expect(
      [TYPE_SCALE.subtitle1, TYPE_SCALE.subtitle2, TYPE_SCALE.body1, TYPE_SCALE.body2].map(
        (step) => step.tag,
      ),
    ).toEqual(['p', 'p', 'p', 'p']);
    expect([TYPE_SCALE.caption, TYPE_SCALE.overline].map((step) => step.tag)).toEqual([
      'span',
      'span',
    ]);
  });

  it('gives inherit a span and no class, so it keeps the size of the text around it', () => {
    expect(TYPE_SCALE.inherit).toEqual({ tag: 'span', style: undefined });
  });
});

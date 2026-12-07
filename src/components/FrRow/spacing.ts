import type { PropType } from 'vue';

const alignValues = ['start', 'center', 'end', 'baseline', 'stretch'] as const;
const justifyValues = [
  'start',
  'center',
  'end',
  'space-between',
  'space-around',
  'space-evenly',
] as const;

/** The space between an FrRow's columns: unset, the standard 12px gap; `'none'`, edge to edge */
export type FrRowSpacing = 'none';
/** How an FrRow lines its columns up across the row (CSS align-items) */
export type FrRowAlign = (typeof alignValues)[number];
/** How an FrRow spreads its columns along the row (CSS justify-content) */
export type FrRowJustify = (typeof justifyValues)[number];

/** A string prop limited to `values`, typed as their union and checked at runtime */
function oneOf<T extends string>(values: readonly T[]) {
  return {
    // Through unknown: TypeScript will not narrow String to a generic T directly
    type: String as unknown as PropType<T>,
    default: undefined,
    validator: (value: string) => (values as readonly string[]).includes(value),
  };
}

export const frRowProps = {
  /** none puts the columns edge to edge */
  spacing: oneOf<FrRowSpacing>(['none']),
  /** How the columns line up across the row */
  align: oneOf(alignValues),
  /** How the columns spread along the row */
  justify: oneOf(justifyValues),
};

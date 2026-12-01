/** One step of the type scale: the element it renders as, and the classes that style it */
export interface FrTypeScaleStep {
  tag: string;
  style: string | undefined;
}

/**
 * The text variants, each with its default element and its classes. h1 to h4 are FrText's own
 * sizes; the rest are the Material 3 classes of Vuetify 4 nearest in size to the Material 2
 * variant each is named after (Vuetify 4 has no text-h5, text-body-1, text-caption and so on)
 */
export const TYPE_SCALE = {
  h1: { tag: 'h1', style: 'fr-text-h1' },
  h2: { tag: 'h2', style: 'fr-text-h2' },
  h3: { tag: 'h3', style: 'fr-text-h3' },
  h4: { tag: 'h4', style: 'fr-text-h4' },
  // 24px
  h5: { tag: 'h5', style: 'text-headline-small' },
  // 22px
  h6: { tag: 'h6', style: 'text-title-large' },
  // 16px and 14px, medium weight
  subtitle1: { tag: 'p', style: 'text-title-medium' },
  subtitle2: { tag: 'p', style: 'text-title-small' },
  // 16px and 14px
  body1: { tag: 'p', style: 'text-body-large' },
  body2: { tag: 'p', style: 'text-body-medium' },
  // 12px
  caption: { tag: 'span', style: 'text-body-small' },
  // 11px, in capitals
  overline: { tag: 'span', style: 'text-label-small text-uppercase' },
  // the size of the text around it, for a styled run within a line or a label.
  inherit: { tag: 'span', style: undefined },
} as const satisfies Record<string, FrTypeScaleStep>;

/** The name of a step of the type scale */
export type FrTextVariant = keyof typeof TYPE_SCALE;

import type { VForm } from 'vuetify/components/VForm';

type VFormInstance = InstanceType<typeof VForm>;

/** What VForm's validation finds: whether every field passed, and each failing field's errors */
export type VFormValidationResult = Awaited<ReturnType<VFormInstance['validate']>>;

/**
 * What the default slot gets: the form's state (`isValid`, `errors`, `isValidating`...), `reset`
 * and `resetValidation`, and FrForm's `validate`, which resolves to whether every field passed
 */
export type FrFormSlotScope = Omit<
  Parameters<NonNullable<VFormInstance['$slots']['default']>>[0],
  'validate'
> & {
  validate: () => Promise<boolean>;
};

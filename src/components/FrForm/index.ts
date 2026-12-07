import FrFormComponent from './FrForm.vue';

export type { FrFormSlotScope } from './types';

/**
 * A Vuetify VForm that never submits the page. Submitting it checks its fields and emits `submit`
 * with whether they all passed; `v-model` is whether they all pass. Its ref exposes `validate`,
 * which resolves to a boolean, `reset` and `resetValidation`. Both submitting and `validate` move
 * focus to the first field that fails
 */
export const FrForm = FrFormComponent;

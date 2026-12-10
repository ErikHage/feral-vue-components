<script setup lang="ts">
import { useId, type VNode } from 'vue';
import type { FrBtnColor } from '../FrBtn';
import { FrDialog, type FrDialogSize } from '../FrDialog';
import { useFrLabels } from '../FrLabelsProvider/labels';

defineOptions({ name: 'FrConfirmationDialog' });

const labels = useFrLabels();

const props = withDefaults(
  defineProps<{
    /** The question, in the header: a confirmation always has one */
    title: string;
    /** Shown under the title */
    subtitle?: string;
    /** The body, unless the default slot replaces it. Screen readers read it as the description */
    message?: string;
    /** The confirm button's text */
    confirmText?: string;
    /** The Cancel button's text, "Cancel" by default */
    cancelText?: string;
    /** The confirm button's colour: primary unless, say, it deletes (`danger`) */
    confirmColor?: FrBtnColor;
    /** Disables the confirm button */
    confirmDisabled?: boolean;
    /** Shows the confirm button loading and keeps the dialog from closing until it stops */
    confirmLoading?: boolean;
    /**
     * Closes the dialog as soon as confirm is pressed. Turn it off to close it yourself once the
     * work is done, with `confirm-loading` on meanwhile
     */
    autoClose?: boolean;
    /** How wide it may grow, as FrDialog's `size` */
    size?: FrDialogSize;
    /** Set on the card; its buttons get `<id>-close`, `<id>-cancel` and `<id>-confirm` */
    id?: string;
  }>(),
  {
    subtitle: undefined,
    message: undefined,
    confirmText: undefined,
    cancelText: undefined,
    confirmColor: 'primary',
    autoClose: true,
    size: 'small',
    id: undefined,
  },
);

const emit = defineEmits<{
  /** The confirm button was pressed */
  confirm: [];
  /** The user closed it without confirming: Cancel, the close button, Esc or a click outside */
  cancel: [];
}>();

// Open or closed. Without a v-model from the caller it is the dialog's own, so the activator
// alone opens it
const model = defineModel<boolean>({ default: false });

defineSlots<{
  /** What opens the dialog: bind `props` onto it */
  activator?: (scope: { isActive: boolean; props: Record<string, unknown> }) => VNode[];
  /** Replaces `message` */
  default?: () => VNode[];
}>();

const messageId = useId();

// FrDialog asks to change v-model only when the user opens or closes it; a close that comes from
// here (auto-close) or from the caller's v-model goes down as a prop instead. So every close it
// asks for is the user's, which is what cancel means
function onUpdate(open: boolean) {
  model.value = open;
  if (!open) {
    emit('cancel');
  }
}

function confirm() {
  emit('confirm');
  if (props.autoClose) {
    model.value = false;
  }
}
</script>

<!--
  An FrDialog that asks one question: the title, a message, Cancel and a confirm button, and a
  close button. The caller's other attributes (persistent, @close...) fall through onto FrDialog
-->
<template>
  <fr-dialog
    :id="props.id"
    :model-value="model"
    class="fr-confirmation-dialog"
    :title="props.title"
    :subtitle="props.subtitle"
    :size="props.size"
    closable
    :confirm-text="props.confirmText ?? labels.confirmationDialog.confirm"
    :cancel-text="props.cancelText"
    :confirm-color="props.confirmColor"
    :confirm-disabled="props.confirmDisabled"
    :confirm-loading="props.confirmLoading"
    :aria-describedby="messageId"
    @update:model-value="onUpdate"
    @confirm="confirm"
  >
    <template v-if="$slots.activator" #activator="scope">
      <slot name="activator" v-bind="scope" />
    </template>
    <div :id="messageId" class="fr-confirmation-dialog__message">
      <slot>{{ props.message }}</slot>
    </div>
  </fr-dialog>
</template>

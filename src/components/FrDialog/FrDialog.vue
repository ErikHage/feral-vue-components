<script setup lang="ts">
import { computed, ref, useId, watch, type VNode } from 'vue';
import { useLocale } from 'vuetify';
import {
  VCard,
  VCardActions,
  VCardItem,
  VCardSubtitle,
  VCardText,
  VCardTitle,
} from 'vuetify/components/VCard';
import { VDialog } from 'vuetify/components/VDialog';
import { VDivider } from 'vuetify/components/VDivider';
import { VSpacer } from 'vuetify/components/VGrid';
import { FrBtn, type FrBtnColor } from '../FrBtn';
import { FrBtnContextProvider } from '../FrBtn/context';
import { FrIconBtn } from '../FrIconBtn';
import { frDialogWidths, type FrDialogSize } from './size';

defineOptions({ name: 'FrDialog' });

const props = withDefaults(
  defineProps<{
    /** Shown in the card's header, and names the dialog for screen readers */
    title?: string;
    /** Shown under the title */
    subtitle?: string;
    /** Adds a close button to the header, which closes the dialog */
    closable?: boolean;
    /** Puts a divider under the header and above the actions */
    dividers?: boolean;
    /** How wide it may grow: sm 420px, md 560px, lg 800px, xl 1140px, or auto to fit its content */
    size?: FrDialogSize;
    /** Overrides `size` */
    maxWidth?: string | number;
    /** Clicking outside or pressing Esc doesn't close it */
    persistent?: boolean;
    /** Keeps the header and actions in place while the body scrolls */
    scrollable?: boolean;
    /** Set on the card; its buttons get `<id>-close`, `<id>-cancel` and `<id>-confirm` */
    id?: string;
    /**
     * Adds a confirm button, last on the right, that emits confirm. A Cancel button comes with it
     * unless `hide-cancel`
     */
    confirmText?: string;
    /**
     * The Cancel button's text, "Cancel" by default. Given without `confirm-text`, it adds a Cancel
     * button alone. Cancel closes the dialog and emits cancel. It is in the danger colour, or neutral
     * when the confirm button already is, so a dialog never has two red buttons
     */
    cancelText?: string;
    /** Leaves out the Cancel button that comes with `confirm-text` */
    hideCancel?: boolean;
    /** The confirm button's colour: primary unless, say, it deletes (`danger`) */
    confirmColor?: FrBtnColor;
    /** Disables the confirm button, until the form is valid, say */
    confirmDisabled?: boolean;
    /**
     * Shows the confirm button loading, while it saves. Until it stops, the dialog can't be closed:
     * Cancel and the close button are disabled, and Esc and clicks outside do nothing
     */
    confirmLoading?: boolean;
  }>(),
  {
    title: undefined,
    subtitle: undefined,
    size: 'medium',
    maxWidth: undefined,
    id: undefined,
    confirmText: undefined,
    cancelText: undefined,
    confirmColor: 'primary',
  },
);

const emit = defineEmits<{
  /** The confirm button was pressed. The dialog stays open: close it once the work is done */
  confirm: [];
  /** The Cancel button was pressed. close follows, as the dialog closes */
  cancel: [];
  /** The dialog closed, whatever closed it: a button, Esc, a click outside, or v-model */
  close: [];
}>();

// Open or closed. Without a v-model from the caller it is FrDialog's own, so the activator
// alone opens it and the close button still closes it
const model = defineModel<boolean>({ default: false });

const slots = defineSlots<{
  /** What opens the dialog: bind `props` onto it */
  activator?: (scope: { isActive: boolean; props: Record<string, unknown> }) => VNode[];
  /** Replaces the title and subtitle */
  title?: () => VNode[];
  /** Under the title and above the divider, kept in place when scrollable: a search box, tabs */
  header?: () => VNode[];
  /** The body, inside the card's text */
  default?: () => VNode[];
  /** Buttons along the bottom, on the left */
  'actions-start'?: () => VNode[];
  /** Buttons along the bottom, on the right, before Cancel and confirm */
  actions?: () => VNode[];
}>();

const { t } = useLocale();
const titleId = useId();
const card = ref<InstanceType<typeof VCard>>();

const width = computed(() =>
  props.size === 'auto'
    ? { width: 'fit-content', maxWidth: props.maxWidth }
    : { width: undefined, maxWidth: props.maxWidth ?? frDialogWidths[props.size] },
);
const hasTitle = computed(() => props.title != null || props.subtitle != null || !!slots.title);
const hasHeader = computed(() => hasTitle.value || props.closable);
const hasCancel = computed(
  () => (props.confirmText != null || props.cancelText != null) && !props.hideCancel,
);
const hasActions = computed(
  () => !!slots.actions || !!slots['actions-start'] || props.confirmText != null || hasCancel.value,
);

function childId(suffix: string) {
  return props.id == null ? undefined : `${props.id}-${suffix}`;
}

// Whatever had focus when the dialog opened without an activator, to hand it back on close.
// With an activator, VDialog hands focus back to it itself
let opener: HTMLElement | null = null;

watch(model, (open, wasOpen) => {
  if (open && !slots.activator) {
    opener = document.activeElement as HTMLElement | null;
  }
  if (!open && wasOpen) {
    emit('close');
  }
});

// Only when focus was lost (on the body) or is still in the dialog: never steal it from
// wherever the caller moved it
function returnFocus() {
  const focus = document.activeElement;
  const lost = !focus || focus === document.body || !!card.value?.$el.contains(focus);
  if (opener && opener.isConnected && lost) {
    opener.focus();
  }
  opener = null;
}

function cancel() {
  emit('cancel');
  model.value = false;
}
</script>

<!--
  A VDialog laid out as a VCard: header, a fixed header slot, body, actions. The caller's other
  attributes (fullscreen, transition...) fall through onto VDialog. The close button is an FrBtn,
  and so are Cancel and the confirm button, after the actions slot's own buttons
-->
<template>
  <v-dialog
    v-model="model"
    class="fr-dialog"
    :class="{ 'fr-dialog--open': model }"
    :width="width.width"
    :max-width="width.maxWidth"
    :persistent="props.persistent || props.confirmLoading"
    :scrollable="props.scrollable"
    :aria-labelledby="hasTitle ? titleId : undefined"
    @after-leave="returnFocus"
  >
    <template v-if="$slots.activator" #activator="scope">
      <slot name="activator" v-bind="scope" />
    </template>
    <v-card :id="props.id" ref="card">
      <v-card-item v-if="hasHeader">
        <div v-if="hasTitle" :id="titleId" class="fr-dialog__title">
          <slot name="title">
            <v-card-title v-if="props.title != null" class="text-wrap">{{
              props.title
            }}</v-card-title>
            <v-card-subtitle v-if="props.subtitle != null" class="text-wrap">{{
              props.subtitle
            }}</v-card-subtitle>
          </slot>
        </div>
        <template v-if="props.closable" #append>
          <fr-icon-btn
            :id="childId('close')"
            class="fr-dialog__close"
            icon="$close"
            :label="t('$vuetify.close')"
            :disabled="props.confirmLoading"
            @click="model = false"
          />
        </template>
      </v-card-item>
      <div
        v-if="$slots.header"
        class="fr-dialog__header flex-shrink-0 px-4 pb-2"
        :class="{ 'pt-4': !hasHeader }"
      >
        <slot name="header" />
      </div>
      <v-divider v-if="props.dividers && (hasHeader || $slots.header)" />
      <v-card-text>
        <slot />
      </v-card-text>
      <template v-if="hasActions">
        <v-divider v-if="props.dividers" />
        <v-card-actions>
          <fr-btn-context-provider variant="text">
            <slot name="actions-start" />
            <v-spacer />
            <slot name="actions" />
            <fr-btn
              v-if="hasCancel"
              :id="childId('cancel')"
              class="fr-dialog__cancel"
              :color="props.confirmColor === 'danger' ? 'neutral' : 'danger'"
              :label="props.cancelText ?? t('$vuetify.confirmEdit.cancel')"
              :disabled="props.confirmLoading"
              @click="cancel"
            />
            <fr-btn
              v-if="props.confirmText != null"
              :id="childId('confirm')"
              class="fr-dialog__confirm"
              :color="props.confirmColor"
              :label="props.confirmText"
              :disabled="props.confirmDisabled"
              :loading="props.confirmLoading"
              @click="emit('confirm')"
            />
          </fr-btn-context-provider>
        </v-card-actions>
      </template>
    </v-card>
  </v-dialog>
</template>

<style src="../../styles/scroll-lock.css"></style>

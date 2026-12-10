<script setup lang="ts">
import { computed, ref, type VNode } from 'vue';
import { VIcon } from 'vuetify/components/VIcon';
import { FrFieldGroup } from '../FrFieldGroup';
import { LABEL_PROPS, useFieldLabelling } from '../../utils/field-labelling';
import { useFrLabels } from '../FrLabelsProvider/labels';

defineOptions({ name: 'FrFileDropZone', inheritAttrs: false });

const labels = useFrLabels();

// A roomy area to drop files on or click to choose them, for a form where adding files is the main
// thing to do. It keeps no files itself: each pick or drop emits add with the Files, for the host
// to check and keep (and list, with a way to take one back). FrFileField is the one-line field,
// for when a file is one value among many
const props = defineProps({
  ...LABEL_PROPS,
  /** The file types offered, as the input's accept attribute, such as ".jpg, .jpeg"; dropped files are not filtered */
  accept: { type: String, default: undefined },
  /** Many files at once; without it, add passes only the first */
  multiple: { type: Boolean, default: false },
  /** The call to action in the middle of the area */
  prompt: { type: String, default: undefined },
  /** A quieter line under it, such as the formats and sizes accepted */
  hint: { type: String, default: undefined },
  /** A message under the area, which marks it invalid, such as a file the host turned down */
  error: { type: String, default: undefined },
  /** An mdi icon above the prompt */
  icon: { type: String, default: 'mdi-cloud-upload-outline' },
  disabled: { type: Boolean, default: false },
  /** Lands on the native file input, which a driver can send a file path to; generated when not given */
  id: { type: String, default: undefined },
});

const emit = defineEmits<{
  /** Files were picked or dropped: all of them with multiple, otherwise the first alone */
  add: [files: File[]];
}>();

defineSlots<{
  /** What the host shows of the files chosen, such as removable chips; clicking it does not open the file picker */
  default?: () => VNode[];
}>();

const { fieldId, groupAttrs, fieldAttrs } = useFieldLabelling(props);

// The hint sits inside the area, so the input is pointed at it as well as at the messages
const inputAttrs = computed(() => ({
  ...fieldAttrs.value,
  'aria-describedby': [
    fieldAttrs.value['aria-describedby'],
    props.hint ? `${fieldId.value}-hint` : undefined,
  ]
    .filter(Boolean)
    .join(' '),
}));

// Entering a child of the area fires enter and leave in turn, so the depth says whether a drag
// is still over it
const depth = ref(0);
const over = ref(false);

function dragEnter() {
  if (!props.disabled) {
    depth.value++;
    over.value = true;
  }
}

function dragLeave() {
  depth.value = Math.max(0, depth.value - 1);
  over.value = depth.value > 0;
}

function add(fileList: FileList | null | undefined) {
  const files = Array.from(fileList ?? []);
  if (files.length > 0) {
    emit('add', props.multiple ? files : files.slice(0, 1));
  }
}

function drop(event: DragEvent) {
  depth.value = 0;
  over.value = false;
  if (!props.disabled) {
    add(event.dataTransfer?.files);
  }
}

// The input is cleared after each pick, so the same file can be picked again (the host decides
// about duplicates)
function pick(event: Event) {
  const input = event.target as HTMLInputElement;
  add(input.files);
  input.value = '';
}
</script>

<!--
  The label and description go above the area through FrFieldGroup. The caller's class and style
  land on that group; its other attributes go on to the file input
-->
<template>
  <fr-field-group v-bind="groupAttrs" class="fr-file-drop-zone">
    <label
      class="fr-file-drop-zone__area"
      :class="{
        'fr-file-drop-zone__area--over': over,
        'fr-file-drop-zone__area--disabled': disabled,
        'fr-file-drop-zone__area--invalid': Boolean(error),
      }"
      @dragenter.prevent="dragEnter"
      @dragover.prevent
      @dragleave.prevent="dragLeave"
      @drop.prevent="drop"
    >
      <input
        v-bind="inputAttrs"
        :id="fieldId"
        class="fr-file-drop-zone__input"
        type="file"
        :accept="accept"
        :multiple="multiple"
        :disabled="disabled"
        @change="pick"
      />
      <v-icon :icon="icon" size="32" class="fr-file-drop-zone__icon" />
      <span class="fr-file-drop-zone__prompt">{{ prompt ?? labels.fileDropZone.prompt }}</span>
      <span v-if="hint" :id="`${fieldId}-hint`" class="fr-file-drop-zone__hint">{{ hint }}</span>
      <div v-if="$slots.default" class="fr-file-drop-zone__files" @click.prevent>
        <slot />
      </div>
    </label>
    <div v-if="error" :id="`${fieldId}-messages`" class="fr-file-drop-zone__error" role="alert">
      {{ error }}
    </div>
  </fr-field-group>
</template>

<!-- Not scoped: the files slot's content is the host's. In Vuetify's components layer, so a caller's utility classes win -->
<style src="../../styles/tokens.css"></style>
<style>
@layer vuetify-components {
  /* It fills the height it is given, such as a grid cell stretched beside a card, so the area is
     never the shorter of the two (a height of 100% would turn the stretch off) */
  .fr-file-drop-zone {
    display: flex;
    flex-direction: column;
  }

  .fr-file-drop-zone__area {
    position: relative;
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    min-height: 160px;
    padding: 24px;
    text-align: center;
    border: 2px dashed rgba(var(--v-theme-on-surface), 0.24);
    border-radius: var(--fr-radius-medium);
    background: rgba(var(--v-theme-on-surface), var(--fr-tint-faint));
    cursor: pointer;
    transition:
      border-color var(--fr-duration-medium) ease,
      background-color var(--fr-duration-medium) ease;
  }

  .fr-file-drop-zone__area:hover,
  .fr-file-drop-zone__area:focus-within {
    border-color: rgb(var(--v-theme-primary));
  }

  .fr-file-drop-zone__area--over {
    border-color: rgb(var(--v-theme-primary));
    background: rgba(var(--v-theme-primary), var(--fr-tint-primary));
  }

  /* danger, which the feral themes call error. It stays on hover, focus and a drag over it */
  .fr-file-drop-zone__area.fr-file-drop-zone__area--invalid {
    border-color: rgb(var(--v-theme-error));
  }

  .fr-file-drop-zone__area--disabled {
    cursor: default;
    opacity: var(--v-disabled-opacity);
    pointer-events: none;
  }

  /* Out of sight but still focusable and reachable by a driver, as the area is its visible face */
  .fr-file-drop-zone__input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    overflow: hidden;
  }

  .fr-file-drop-zone__icon {
    opacity: var(--v-medium-emphasis-opacity);
  }

  .fr-file-drop-zone__prompt {
    font-weight: 500;
  }

  .fr-file-drop-zone__hint {
    font-size: 0.75rem;
    opacity: var(--v-medium-emphasis-opacity);
  }

  .fr-file-drop-zone__files {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
    margin-top: 12px;
    cursor: default;
  }

  .fr-file-drop-zone__error {
    margin-top: 4px;
    font-size: 0.75rem;
    color: rgb(var(--v-theme-error));
  }
}
</style>

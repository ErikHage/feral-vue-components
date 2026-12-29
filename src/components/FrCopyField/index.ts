import FrCopyFieldComponent from './FrCopyField.vue';

/**
 * Text with a button that copies it to the clipboard. The button shows a tick when the copy
 * works and an alert when it fails, for 2 seconds. On a device that can hover, it stays hidden
 * until the field is hovered or the button has keyboard focus, unless `show-button` is `always`.
 * `truncate` shortens long text to its first `start-length` (6) and last `end-length` (4)
 * characters, and `tooltip` then shows the whole text on hover. The whole text is always what is
 * copied
 */
export const FrCopyField = FrCopyFieldComponent;

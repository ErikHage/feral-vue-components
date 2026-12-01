/**
 * The attributes that make an element that is not a button act as one: it takes focus, assistive
 * technology announces it as a button, and Enter or Space clicks it. Bind them with v-bind.
 */
export function pressableAttrs() {
  return {
    role: 'button',
    tabindex: '0',
    // onKeydown, not onKeyDown: Vue hyphenates what follows "on", so onKeyDown listens for a
    // "key-down" event, which never fires
    onKeydown: pressOnEnterOrSpace,
  };
}

/** Clicks the element on Enter or Space, unless the key was pressed in an element inside it */
function pressOnEnterOrSpace(event: KeyboardEvent) {
  if (event.target !== event.currentTarget || !['Enter', ' '].includes(event.key)) {
    return;
  }
  // Space would otherwise scroll the page
  event.preventDefault();
  (event.currentTarget as HTMLElement).click();
}

<script setup lang="ts">
import { ref } from 'vue';

const shown = ref(true);
const closes = ref(0);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrAlert</h2>
  <p class="text-medium-emphasis mb-6">
    A message in a tinted, rounded box, coloured by its <code>type</code>: success, info, warning or
    danger. Its slots are <code>title</code> and the message as the default slot, falling back to
    the <code>title</code> and <code>text</code> props, and <code>action</code>, beside it on the
    right. <code>size="small"</code> makes it compact; <code>live</code> (on by default) has screen
    readers read it out as it appears.
  </p>
  <div class="d-flex flex-column ga-4">
    <fr-alert id="plain" title="Defaults" text="color info, the standard height." />
    <fr-alert
      v-for="type in ['success', 'info', 'warning', 'danger'] as const"
      :id="`type-${type}`"
      :key="type"
      :color="type"
      :title="type"
      :text="`color=&quot;${type}&quot;`"
    />
    <fr-alert id="small" color="warning" size="small" text='size="small": compact.' />
    <fr-alert id="note" :live="false" title="A note" text="live off: role note, not alert." />
    <fr-alert id="icon" color="success" icon="mdi-sprout" text="icon replaces the type's own." />
    <fr-alert id="slots" color="warning">
      <template #title>Title slot: <em class="ml-1">frost tonight</em></template>
      The message is the default slot, so anything can go here.
    </fr-alert>
    <fr-alert id="action" color="danger" title="Couldn't load the plots" closable>
      The action slot sits on the right, before the close button.
      <template #action>
        <fr-btn variant="text" color="danger" label="Retry" />
      </template>
    </fr-alert>
    <fr-alert
      id="closable"
      v-model="shown"
      title="Closable, with v-model"
      :text="`Close it, then bring it back below. Closed ${closes} times.`"
      closable
      @close="closes++"
    />
    <div>
      <fr-btn
        id="show-again"
        :disabled="shown"
        label="Show the closable alert again"
        @click="shown = true"
      />
    </div>
  </div>
</template>

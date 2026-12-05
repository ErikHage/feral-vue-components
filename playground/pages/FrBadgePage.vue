<script setup lang="ts">
import { ref } from 'vue';

const count = ref(3);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrBadge</h2>
  <p class="text-medium-emphasis mb-6">
    A count or dot on the corner of what it wraps, or inline when it wraps nothing. A
    <code>content</code> of 0, null or '' hides it unless it is a <code>dot</code>; counts above
    <code>max</code> show as <code>99+</code>. Danger by default; <code>pulse</code> draws the eye;
    <code>label</code> says what it counts for screen readers.
  </p>
  <div class="d-flex flex-wrap align-center ga-10">
    <div class="text-center">
      <fr-badge id="count" :content="count" :label="`${count} unread`">
        <fr-icon icon="mdi-bell" size="large" />
      </fr-badge>
      <div class="text-body-small mt-2">content {{ count }}</div>
    </div>
    <div class="text-center">
      <fr-badge id="max" :content="120" :max="99" color="primary">
        <fr-icon icon="mdi-email" size="large" />
      </fr-badge>
      <div class="text-body-small mt-2">120, max 99</div>
    </div>
    <div class="text-center">
      <fr-badge id="dot" dot color="success">
        <fr-icon icon="mdi-sprout" size="large" />
      </fr-badge>
      <div class="text-body-small mt-2">dot</div>
    </div>
    <div class="text-center">
      <fr-badge id="pulse" :content="1" pulse>
        <fr-icon icon="mdi-alert" size="large" />
      </fr-badge>
      <div class="text-body-small mt-2">pulse</div>
    </div>
    <div class="text-center">
      <fr-badge id="avatar" :content="2" color="info">
        <fr-avatar color="primary" text="EH" />
      </fr-badge>
      <div class="text-body-small mt-2">on an FrAvatar</div>
    </div>
    <div class="text-center">
      <span>Inbox <fr-badge id="inline" content="new" color="teal" /></span>
      <div class="text-body-small mt-2">wrapping nothing: inline</div>
    </div>
  </div>
  <fr-inline class="mt-8">
    <fr-btn id="more" text="One more" @click="count++" />
    <fr-btn id="clear" variant="outlined" text="Read them all (0 hides it)" @click="count = 0" />
  </fr-inline>
</template>

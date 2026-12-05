<script setup lang="ts">
import type { FrBreadcrumbItem } from '../../src';

const trail: FrBreadcrumbItem[] = [
  { title: 'Components', to: '/fr-accordion' },
  { title: 'Links', href: '#/fr-btn' },
  { title: 'FrBreadcrumbs' },
];

const long: FrBreadcrumbItem[] = [
  { title: 'Garden', to: '/fr-accordion' },
  { title: 'North bed', to: '/fr-alert' },
  { title: 'Row 3', to: '/fr-avatar' },
  { title: 'Heirloom tomatoes', to: '/fr-badge' },
  { title: 'Brandywine, sown in March' },
];
</script>

<template>
  <h2 class="text-headline-small mb-4">FrBreadcrumbs</h2>
  <p class="text-medium-emphasis mb-6">
    The trail to the current page, as a "Breadcrumb" nav landmark. Each of <code>items</code> is
    <code>{ title, to }</code>, <code>{ title, href }</code> or <code>{ title }</code>; the last is
    the current page. Compact, on one line, with chevrons between the items, and flush with the
    content beneath it. The app bar above shows one too.
  </p>
  <fr-stack>
    <fr-breadcrumbs id="trail" :items="trail" />
    <fr-breadcrumbs
      id="disabled"
      :items="[{ title: 'Disabled', href: '#/', disabled: true }, { title: 'Here' }]"
    />
    <h3 class="text-body-large">Too long for 280px: cut off at the edge</h3>
    <div class="d-flex" style="width: 280px; outline: 1px dashed currentColor">
      <fr-breadcrumbs id="long" :items="long" />
    </div>
  </fr-stack>
</template>

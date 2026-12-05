<template>
  <h2 class="text-headline-small mb-4">FrBackToTop</h2>
  <p class="text-medium-emphasis mb-6">
    A floating <code>FrFab</code> that scrolls a long page back to its top. It shows once the page
    has scrolled past <code>threshold</code> pixels (400 by default), scrolls smoothly unless the
    viewer prefers reduced motion, then moves focus to the page's <code>&lt;main&gt;</code>, so the
    next Tab starts from the top. Scroll down to see it.
  </p>
  <fr-stack>
    <fr-card
      v-for="week in 30"
      :id="`week-${week}`"
      :key="week"
      :title="`Week ${week}`"
      :subtitle="`Plot notes for week ${week}`"
    >
      Watered the beds, weeded the paths, and checked the tomatoes for blight.
    </fr-card>
  </fr-stack>
  <fr-back-to-top id="back-to-top" />
</template>

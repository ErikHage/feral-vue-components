<script setup lang="ts">
// A picture to fill the avatar with: a green square with a sprout-like stroke
const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#2e7d32"/><path d="M20 32V18m0 0c-6 0-9-4-9-8 5 0 9 3 9 8zm0 0c6 0 9-4 9-8-5 0-9 3-9 8z" stroke="#fff" stroke-width="2.5" fill="none"/></svg>',
)}`;
</script>

<template>
  <h2 class="text-headline-small mb-4">FrAvatar</h2>
  <p class="text-medium-emphasis mb-6">
    A circle, or with <code>square</code> a rounded square, holding a picture (<code>image</code>,
    described by <code>alt</code>), an <code>icon</code>, short <code>text</code> such as initials,
    or the default slot. <code>color</code> takes a tone or a hue; neutral is a soft grey. For a
    badge, wrap it in an <code>FrBadge</code>.
  </p>
  <div class="d-flex flex-wrap align-center ga-6">
    <div class="text-center">
      <fr-avatar id="text" color="primary" text="EH" />
      <div class="text-body-small mt-1">text</div>
    </div>
    <div class="text-center">
      <fr-avatar id="icon" color="success" icon="mdi-sprout" />
      <div class="text-body-small mt-1">icon</div>
    </div>
    <div class="text-center">
      <fr-avatar id="image" :image="picture" alt="A sprout" />
      <div class="text-body-small mt-1">image, alt</div>
    </div>
    <div class="text-center">
      <fr-avatar id="neutral" color="neutral" text="NA" />
      <div class="text-body-small mt-1">neutral</div>
    </div>
    <div class="text-center">
      <fr-avatar id="danger" color="danger" icon="mdi-alert" />
      <div class="text-body-small mt-1">danger</div>
    </div>
    <div class="text-center">
      <fr-avatar id="slot" color="teal">
        <strong>VH</strong>
      </fr-avatar>
      <div class="text-body-small mt-1">default slot</div>
    </div>
    <div class="text-center">
      <fr-avatar id="square" color="indigo" text="XL" size="x-large" square />
      <div class="text-body-small mt-1">x-large, square</div>
    </div>
    <div class="text-center">
      <fr-avatar id="dot" color="warning" size="8" />
      <div class="text-body-small mt-1">8px dot</div>
    </div>
    <div class="text-center">
      <fr-badge :content="3">
        <fr-avatar id="badged" color="primary" text="EH" />
      </fr-badge>
      <div class="text-body-small mt-1">in an FrBadge</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue';
import { useTheme } from 'vuetify';
import { feralThemes, type FrThemeMenuValue } from '../../src';

const theme = useTheme();
const picked = ref<FrThemeMenuValue>(
  Object.values(feralThemes).find(({ name }) => name === theme.name.value)?.id ?? 'dark',
);
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

/**
 * What a host does with the pick: System follows the device, and keeps following it. The
 * playground registers Dark before Light, so those are its first dark and light themes
 */
function apply() {
  if (picked.value !== 'system') {
    theme.change(feralThemes[picked.value].name);
  } else {
    theme.change(prefersDark.matches ? 'feralDark' : 'feralLight');
  }
}

watch(picked, apply);
prefersDark.addEventListener('change', apply);
onBeforeUnmount(() => prefersDark.removeEventListener('change', apply));
</script>

<template>
  <h2 class="text-headline-small mb-4">FrThemeMenu</h2>
  <p class="text-medium-emphasis mb-6">
    A toolbar button showing the picked theme's icon, opening a menu of the app's themes, then
    System. The playground registers Dark, Light, Dim and High contrast, in that order, with
    <code>createFeralVuetifyOptions({ themes })</code>. The menu only reports the pick through
    <code>v-model</code>; this page applies it to the playground, System following the device.
  </p>
  <div class="d-flex align-center ga-2">
    <span>Toolbar:</span>
    <fr-theme-menu id="theme" v-model="picked" />
    <span class="text-medium-emphasis">
      picked <span id="picked">{{ picked }}</span>, showing {{ theme.name.value }}
    </span>
  </div>
</template>

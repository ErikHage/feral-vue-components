<script setup lang="ts">
import { useTemplateRef, type ComponentPublicInstance, type VNode } from 'vue';
import { VApp } from 'vuetify/components/VApp';
import { VAppBar } from 'vuetify/components/VAppBar';
import { VContainer, VSpacer } from 'vuetify/components/VGrid';
import { VMain } from 'vuetify/components/VMain';
import { FrAppLogo } from '../FrAppLogo';
import { appBarProps } from '../FrAppShell/bar';
import { useStoredTheme } from '../FrAppShell/theme';
import { FrSnackbarQueue } from '../FrSnackbarQueue';
import { FrThemeMenu } from '../FrThemeMenu';

defineOptions({ name: 'FrAppFrame' });

const props = defineProps({
  /** The app's name, beside the logo */
  title: { type: String, required: true },
  /** A line under the app's name */
  subtitle: { type: String, default: '' },
  /**
   * Given, the bar has the theme menu, and the theme the user picks is kept in localStorage as
   * `<storagePrefix>.theme`. Give FrAppShell's `storagePrefix`, so both frames show the same theme
   */
  storagePrefix: { type: String, default: undefined },
});

defineSlots<{
  /** The view, such as the app's router-view */
  default?: () => VNode[];
  /** At the bar's end */
  toolbar?: () => VNode[];
}>();

// The prefix is read once: a frame does not move its theme to another key
const storedTheme = props.storagePrefix
  ? useStoredTheme(() => props.storagePrefix as string)
  : null;

const main = useTemplateRef<ComponentPublicInstance>('main');

function focusMain() {
  (main.value!.$el as HTMLElement).focus();
}
</script>

<!--
  A feral app's frame for the pages shown to someone not logged in, such as the login page or a
  page not found: a bar with the logo and the app's name, the view, and the app's toasts
  (useToast). The bar is FrAppShell's, and the view is padded as in FrAppShell. With
  `storagePrefix`, it has FrAppShell's theme menu and keeps the theme under the same key. A skip
  link leads to the view
-->
<template>
  <v-app class="fr-app-frame">
    <a href="#app-main" class="fr-app-frame__skip-link" @click.prevent="focusMain">
      Skip to content
    </a>

    <v-app-bar v-bind="appBarProps">
      <div class="fr-app-frame__brand">
        <div class="fr-app-frame__mark"><fr-app-logo :size="24" /></div>
        <div class="fr-app-frame__name">
          <span class="fr-app-frame__title">{{ props.title }}</span>
          <span v-if="props.subtitle" class="fr-app-frame__subtitle">{{ props.subtitle }}</span>
        </div>
      </div>
      <v-spacer />
      <fr-theme-menu
        v-if="storedTheme"
        :model-value="storedTheme.preference.value"
        @update:model-value="storedTheme.apply"
      />
      <slot name="toolbar" />
    </v-app-bar>

    <v-main id="app-main" ref="main" tabindex="-1" class="fr-app-frame__main">
      <!-- No side padding on a phone (below sm, 600px), as in FrAppShell -->
      <v-container fluid class="fr-app-frame__content px-0 px-sm-8 pb-8 pt-0">
        <slot />
      </v-container>
    </v-main>

    <fr-snackbar-queue />
  </v-app>
</template>

<style src="../../styles/tokens.css"></style>
<style src="../../styles/app-frames.css"></style>
<style>
@layer vuetify-components {
  .fr-app-frame__brand {
    display: flex;
    align-items: center;
    min-width: 0;
  }
}

/* Outside the layer, as FrAppShell's rule for its view is */
.fr-app-frame__main:focus {
  outline: none;
}
</style>

<script setup lang="ts">
import { useToast } from '../../src';
import { shellOptions } from '../shell';

const toast = useToast();

const usage = `<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
// The frame follows the route: only someone logged in reaches these pages
const loggedInPage = computed(() =>
  route.matched.some((record) => record.meta.requiresAuthenticated),
);
</${'script'}>

<template>
  <fr-app-shell v-if="loggedInPage" title="Feral" subtitle="Authentication"
    storage-prefix="feral-authentication" ...>
    <router-view />
  </fr-app-shell>
  <fr-app-frame v-else title="Feral" subtitle="Authentication"
    storage-prefix="feral-authentication">
    <router-view />
  </fr-app-frame>
</template>`;
</script>

<template>
  <h2 class="text-headline-small mb-4">FrAppFrame</h2>
  <p class="text-medium-emphasis mb-6">
    The frame for the pages shown to someone not logged in, such as the login page or a page not
    found, where FrAppShell's drawer and command palette have nothing to offer. Like FrAppShell, it
    renders its own <code>v-app</code>, so it goes at the root of the app, in place of one.
  </p>

  <h3 class="text-title-medium mb-2">What it holds</h3>
  <ul class="ms-6 mb-6 text-body-medium">
    <li>
      <strong>FrAppShell's bar</strong>: the logo, <code>title</code> over an optional
      <code>subtitle</code> (as in FrAppShell's drawer), and the <code>toolbar</code> slot at its
      end.
    </li>
    <li>
      <strong>The theme menu</strong>, when given <code>storage-prefix</code>. Give FrAppShell's,
      and both frames show the theme the user picked in either.
    </li>
    <li>
      <strong>The view</strong> in the default slot, padded as in FrAppShell: none at the sides on a
      phone, 32px from 600px up. A skip link leads to it.
    </li>
    <li><strong>The app's toasts</strong>, from <code>useToast()</code>.</li>
  </ul>

  <h3 class="text-title-medium mb-2">Using it</h3>
  <p class="text-body-medium mb-2">Beside FrAppShell, picked by the route:</p>
  <fr-code-block class="mb-6">{{ usage }}</fr-code-block>

  <h3 class="text-title-medium mb-2">Try it on this playground</h3>
  <p class="text-body-medium mb-4">
    The button swaps this playground's FrAppShell for FrAppFrame, and back.
  </p>
  <fr-btn
    id="swap-frame"
    class="mr-2 mb-2"
    :label="shellOptions.frame ? 'Back to FrAppShell' : 'Show this page in FrAppFrame'"
    @click="shellOptions.frame = !shellOptions.frame"
  />
  <fr-btn
    id="frame-toast"
    class="mb-2"
    variant="text"
    label="Show a toast"
    @click="toast.success('A toast in the current frame')"
  />
</template>

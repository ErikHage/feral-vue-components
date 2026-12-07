<script setup lang="ts">
import { VSpacer } from 'vuetify/components/VGrid';

defineOptions({ name: 'FrSpacer' });
</script>

<!--
  The caller's attributes (tag, class, style...) fall through onto VSpacer, which grows to take
  the free space in a flex row, pushing what follows it to the far end. It holds nothing: no slot
  is passed on, so it is always an empty element
-->
<template>
  <v-spacer class="fr-spacer" />
</template>

<!--
  Never run: vue-tsc checks it during `npm run typecheck`, to prove the FeralComponents plugin
  takes the app-wide field defaults as its options
-->
<script setup lang="ts">
import { createApp } from 'vue';
import { FeralComponents } from '../../src';

createApp({}).use(FeralComponents);
createApp({}).use(FeralComponents, { labelPosition: 'inside' });
// @ts-expect-error the label position is above or inside
createApp({}).use(FeralComponents, { labelPosition: 'floating' });
</script>

<template>
  <div />
</template>

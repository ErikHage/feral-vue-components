<script setup lang="ts">
import { ref } from 'vue';

const spacing = ref<'standard' | 'none'>('standard');
const justify = ref<'start' | 'center' | 'end' | 'space-between' | 'space-around'>('start');
</script>

<template>
  <h2 class="text-headline-small mb-4">FrRow</h2>
  <p class="text-medium-emphasis mb-6">
    A row of the 12-column grid; its default slot holds the <code>FrCol</code>s, 12px apart and 12px
    from the row before. <code>spacing="none"</code> puts them edge to edge;
    <code>align</code> lines them up across the row and <code>justify</code> spreads them along it.
  </p>
  <fr-row class="mb-2" align="center">
    <fr-col cols="auto">
      <fr-chip-group
        v-model="spacing"
        :options="['standard', 'none']"
        :option-label="(value) => `spacing: ${value}`"
        emphasize-selected
      />
    </fr-col>
    <fr-col cols="auto">
      <fr-chip-group
        v-model="justify"
        :options="['start', 'center', 'end', 'space-between', 'space-around']"
        emphasize-selected
      />
    </fr-col>
  </fr-row>
  <div id="spaced" class="mb-6">
    <fr-row
      v-for="row in 2"
      :key="row"
      :spacing="spacing === 'none' ? 'none' : undefined"
      :justify="justify"
    >
      <fr-col v-for="n in 3" :key="n" cols="3">
        <fr-code-block class="ma-0">row {{ row }}, col {{ n }}</fr-code-block>
      </fr-col>
    </fr-row>
  </div>
  <h3 class="text-body-large mb-2">align="end", columns of different heights</h3>
  <fr-row align="end" style="min-height: 160px">
    <fr-col><fr-code-block class="ma-0">short</fr-code-block></fr-col>
    <fr-col
      ><fr-code-block class="ma-0">{{ 'taller\n'.repeat(4) }}</fr-code-block></fr-col
    >
    <fr-col><fr-code-block class="ma-0">short</fr-code-block></fr-col>
  </fr-row>
</template>

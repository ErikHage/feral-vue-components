<script setup lang="ts">
const fields = Array.from({ length: 16 }, (_, index) => `Field ${index + 1}`);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrSurface</h2>
  <p class="text-medium-emphasis mb-6">
    Wraps <code>VSheet</code>: a plain, rounded background for a region of the page, inset by
    <code>padding</code> (<code>none</code>, <code>small</code> 16px, <code>medium</code> 24px by
    default, <code>large</code> 32px). Surfaces stacked one after another are 12px apart.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Defaults, stacked: 12px apart</h3>
      <fr-surface id="plain">Tomatoes, basil and beans.</fr-surface>
      <fr-surface id="second" padding="small">padding small</fr-surface>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">bordered, raised, floating</h3>
      <fr-stack>
        <fr-surface id="bordered" bordered>bordered</fr-surface>
        <fr-surface id="raised" raised>raised</fr-surface>
        <fr-surface id="floating" floating>floating</fr-surface>
        <fr-surface id="tonal" tonal color="info">tonal info</fr-surface>
      </fr-stack>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">accent danger, label Failures (a region)</h3>
      <fr-surface id="accent" accent="danger" bordered label="Failures">
        Three plantings failed to sprout.
      </fr-surface>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">color success; transparent inside a tonal card</h3>
      <fr-surface id="colored" color="success" padding="small" class="mb-3"
        >color success</fr-surface
      >
      <fr-card tonal padding="none">
        <fr-surface id="transparent" transparent padding="small"
          >transparent, padding small</fr-surface
        >
      </fr-card>
    </fr-col>
    <fr-col cols="12">
      <h3 class="text-body-large mb-2">sticky bottom: a save bar after a long form</h3>
      <fr-stack>
        <fr-surface v-for="field in fields" :key="field" bordered padding="small">
          {{ field }}
        </fr-surface>
        <fr-surface id="sticky" sticky="bottom" floating padding="small">
          <fr-inline>
            <fr-spacer />
            <fr-btn label="Cancel" variant="text" />
            <fr-btn label="Save" color="primary" />
          </fr-inline>
        </fr-surface>
      </fr-stack>
      <p id="after" class="mt-6">Content after the form: the save bar comes to rest above this.</p>
    </fr-col>
  </fr-row>
</template>

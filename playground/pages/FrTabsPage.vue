<script setup lang="ts">
import { ref } from 'vue';

const planning = ref('planning');
const planningOptions = [
  { label: 'To Start', value: 'planning' },
  { label: 'To Plant', value: 'propagation' },
];
const plantTab = ref<string>();
const plantOptions = [
  'Details',
  'Taxonomy',
  'Sowing',
  'Planting',
  'Growing',
  'Harvesting',
  'Schedules',
];
const files = ref([
  { name: 'notes.md', closable: false },
  { name: 'beds.csv', closable: true },
  { name: 'seeds.csv', closable: true },
]);
const file = ref('notes.md');
const closed = ref<string[]>([]);

function closeFile(value: unknown) {
  closed.value.push(String(value));
  files.value = files.value.filter((each) => each.name !== value);
  if (file.value === value) {
    file.value = files.value[0]!.name;
  }
}

const steps = [
  { label: 'Sow', value: 1, icon: 'mdi-seed' },
  { label: 'Grow', value: 2, icon: 'mdi-sprout' },
  { label: 'Harvest', value: 3, icon: 'mdi-basket', locked: true },
];
</script>

<template>
  <h2 class="text-headline-small mb-4">FrTabs</h2>
  <p class="text-medium-emphasis mb-6">
    Folder tabs, the selected one in the surface colour, joined to a panel holding the default slot.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        As the planning page would use it (tab: <span id="planning">{{ planning }}</span>)
      </h3>
      <fr-tabs id="planning-tabs" v-model="planning" :options="planningOptions" label="Stage">
        <template #default="{ tab }">
          <p id="planning-content">
            {{ tab === 'planning' ? 'Seeds to sow this week' : 'Seedlings to plant out' }}
          </p>
        </template>
      </fr-tabs>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        Seven strings, v-model starts empty, centred (tab:
        <span id="plant">{{ plantTab }}</span>)
      </h3>
      <fr-tabs id="plant-tabs" v-model="plantTab" :options="plantOptions" align-tabs="center">
        <template #default="{ tab }">
          <p id="plant-content">{{ tab }} for Tomato</p>
        </template>
      </fr-tabs>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        Closable, small, id-prefix (closed: <span id="closed">{{ closed.join(', ') }}</span>)
      </h3>
      <fr-tabs
        id="file-tabs"
        v-model="file"
        :options="files"
        option-label="name"
        option-value="name"
        option-closable="closable"
        id-prefix="file-"
        size="small"
        @close="closeFile"
      >
        <template #default="{ tab }">
          <p id="file-content">Contents of {{ tab }}</p>
        </template>
      </fr-tabs>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Icons through the option slot, one disabled, no panel</h3>
      <fr-tabs id="steps" :options="steps" option-disabled="locked">
        <template #option="{ option }">
          <fr-icon :icon="(option as { icon: string }).icon" class="me-2" />
          {{ (option as { label: string }).label }}
        </template>
      </fr-tabs>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Fill, in a 240px box</h3>
      <div style="height: 240px">
        <fr-tabs id="fill-tabs" :options="['Log', 'Notes']" fill>
          <template #default>
            <div id="fill-content" class="border-dashed border-md">Fills the panel</div>
          </template>
        </fr-tabs>
      </div>
    </fr-col>
  </fr-row>
</template>

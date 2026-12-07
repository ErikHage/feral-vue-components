<script setup lang="ts">
import { ref } from 'vue';

const confirmed = ref(false);
const enableEdit = ref(false);
const frost = ref(true);
const terms = ref(false);
const beds = ref([
  { id: 1, name: 'Bed 1', rotated: false },
  { id: 2, name: 'Bed 2', rotated: true },
]);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrToggleSwitch</h2>
  <p class="text-medium-emphasis mb-6">
    A compact, primary, inset on/off switch, with its own props as FrCheckbox has.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        As the delete dialog would use it (confirmed: <span id="confirmed">{{ confirmed }}</span>)
      </h3>
      <fr-toggle-switch id="confirm" v-model="confirmed" label="I want to delete this item" />
      <fr-btn color="danger" label="Delete" :disabled="!confirmed" />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        The label slot, as the planting page would use it (edit:
        <span id="edit">{{ enableEdit }}</span>)
      </h3>
      <fr-toggle-switch id="lock" v-model="enableEdit">
        <template #label>
          <fr-icon id="lock-icon" :icon="enableEdit ? 'mdi-lock-open' : 'mdi-lock'" />
        </template>
      </fr-toggle-switch>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">A description, and disabled</h3>
      <fr-toggle-switch
        id="frost"
        v-model="frost"
        label="Frost alerts"
        description="Sent at dusk when frost is forecast"
      />
      <fr-toggle-switch id="locked" :model-value="true" label="Locked" disabled />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Required, in a form (terms: {{ terms }})</h3>
      <fr-form>
        <fr-toggle-switch id="terms" v-model="terms" label="I agree to the terms" required />
      </fr-form>
      <fr-toggle-switch id="broken" label="With an error" error="Turn this on to go on" />
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">size="small", in a table, as the map edit page would</h3>
      <fr-table :items="beds">
        <template #head>
          <th>Plot</th>
          <th>Rotated</th>
        </template>
        <template #row="{ item }">
          <tr>
            <td>{{ item.name }}</td>
            <td>
              <fr-toggle-switch
                :id="`rotated-${item.id}`"
                v-model="item.rotated"
                :aria-label="`Rotate ${item.name}`"
                size="small"
              />
            </td>
          </tr>
        </template>
      </fr-table>
    </fr-col>
  </fr-row>
</template>

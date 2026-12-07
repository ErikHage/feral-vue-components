<script setup lang="ts">
import { ref } from 'vue';

const schedules = ref([
  { id: 1, name: 'Water tomatoes', description: 'Every 3 days', pendingRemove: false },
  { id: 2, name: 'Feed squash', description: 'Weekly, May to August', pendingRemove: false },
]);

const statuses = [
  { label: 'Planted', value: 12, color: 'success' },
  { label: 'Harvested', value: 4, color: 'warning' },
];

const notifications = [
  { id: 1, title: 'Frost tonight', subtitle: 'Cover the seedlings', unread: true },
  { id: 2, title: 'Seeds arrived', subtitle: 'Basil, dill, parsley', unread: false },
  { id: 3, title: 'Watering done', subtitle: 'Yesterday', unread: false, done: true },
];

const clicks = ref(0);
</script>

<template>
  <h2 class="text-headline-small mb-4">FrListItem</h2>
  <p class="text-medium-emphasis mb-6">
    One compact row. <code>icon</code> at the start, <code>detail</code> at the end, or the
    <code>prepend</code> and <code>append</code> slots in their places.
  </p>
  <fr-row>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">title, subtitle, icon, detail</h3>
      <fr-list id="props" lines="two">
        <fr-list-item title="Activity type" subtitle="Watering" icon="mdi-water" detail="Daily" />
        <fr-list-item title="Recurrence" subtitle="Every 3 days" icon="mdi-repeat" :detail="12" />
      </fr-list>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Title, subtitle and append slots (schedule dialog)</h3>
      <fr-list id="schedules" lines="two">
        <fr-list-item v-for="item in schedules" :key="item.id">
          <template #title>
            <span :class="{ 'text-error text-decoration-line-through': item.pendingRemove }">
              {{ item.name }}
            </span>
          </template>
          <template #subtitle>{{ item.description }}</template>
          <template #append>
            <fr-btn
              :icon="item.pendingRemove ? 'mdi-close' : 'mdi-delete'"
              :color="item.pendingRemove ? 'neutral' : 'danger'"
              :aria-label="item.pendingRemove ? 'Keep' : 'Remove'"
              variant="text"
              size="small"
              @click="item.pendingRemove = !item.pendingRemove"
            />
          </template>
        </fr-list-item>
      </fr-list>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">Prepend and append slots (year details)</h3>
      <fr-list id="statuses">
        <fr-list-item v-for="status in statuses" :key="status.label" :title="status.label">
          <template #prepend>
            <span class="dot" :class="`bg-${status.color}`" />
          </template>
          <template #append>
            <span class="text-headline-small" :class="`text-${status.color}`">{{
              status.value
            }}</span>
          </template>
        </fr-list-item>
      </fr-list>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">highlighted, dimmed (notifications)</h3>
      <fr-list id="notifications" lines="two">
        <fr-list-item
          v-for="note in notifications"
          :key="note.id"
          :title="note.title"
          :subtitle="note.subtitle"
          :highlighted="note.unread"
          :dimmed="note.done"
        />
      </fr-list>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">
        active, disabled, @click, links (clicks: <span id="clicks">{{ clicks }}</span>)
      </h3>
      <fr-list id="links" nav>
        <fr-list-item title="Garden" icon="mdi-sprout" active />
        <fr-list-item title="Rotate" icon="mdi-rotate-right" disabled @click="clicks++" />
        <fr-list-item title="Count a click" icon="mdi-counter" @click="clicks++" />
        <fr-list-item title="This page" icon="mdi-link" to="/fr-list-item" />
        <fr-list-item
          title="Vuetify docs"
          icon="mdi-open-in-new"
          href="https://vuetifyjs.com"
          target="_blank"
        />
      </fr-list>
    </fr-col>
    <fr-col cols="12" md="6">
      <h3 class="text-body-large mb-2">padding none, small, large</h3>
      <fr-list id="paddings">
        <fr-list-item title="none" padding="none" />
        <fr-list-item title="small" padding="small" />
        <fr-list-item title="large" padding="large" />
      </fr-list>
    </fr-col>
  </fr-row>
</template>

<style scoped>
.dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
</style>

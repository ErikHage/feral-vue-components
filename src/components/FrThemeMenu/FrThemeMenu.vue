<script setup lang="ts">
import { computed, mergeProps, watch, type PropType } from 'vue';
import { VBtn } from 'vuetify/components/VBtn';
import { VCard } from 'vuetify/components/VCard';
import { VList, VListItem } from 'vuetify/components/VList';
import { VMenu } from 'vuetify/components/VMenu';
import { useFeralThemes } from '../../theme/registered';
import {
  frThemeMenuOptions,
  frThemeMenuSystemOption,
  type FrThemeMenuOption,
  type FrThemeMenuValue,
} from './options';
import { useFrLabels } from '../FrLabelsProvider/labels';

defineOptions({ name: 'FrThemeMenu', inheritAttrs: false });

const labels = useFrLabels();

const props = defineProps({
  /**
   * The theme picked: the id of a theme that the app registered, or `system` to follow the
   * device
   */
  modelValue: {
    type: String as PropType<FrThemeMenuValue>,
    required: true,
    validator: (value: string) => frThemeMenuOptions.some((option) => option.value === value),
  },
});

const emit = defineEmits<{
  /** A theme was picked */
  'update:modelValue': [value: FrThemeMenuValue];
}>();

const { themes, hasSystem } = useFeralThemes();

/** The app's themes in the order of its `themes` option, then System if it can follow the device */
const options = computed<FrThemeMenuOption[]>(() => [
  ...themes.value.map(({ id, title, icon }) => ({ value: id, title, icon })),
  ...(hasSystem.value ? [frThemeMenuSystemOption] : []),
]);

const selected = computed(() => options.value.find((option) => option.value === props.modelValue));

/** The picked theme's icon, shown on the button; a neutral one if the value is none of them */
const selectedIcon = computed(() => selected.value?.icon ?? 'mdi-theme-light-dark');

// The validator accepts every feral theme. This warning tells the developer that the app did
// not register the theme it gave
watch(
  selected,
  (option) => {
    if (!option && frThemeMenuOptions.some(({ value }) => value === props.modelValue)) {
      console.warn(
        `[FrThemeMenu] "${props.modelValue}" is not one of the app's themes. Add it to the ` +
          '`themes` option of createFeralVuetifyOptions',
      );
    }
  },
  { immediate: true },
);
</script>

<!--
  A button showing the picked theme's icon, opening a menu of the app's themes and System. It only
  reports the pick through v-model: the host applies it (System meaning the device's preference).
  The caller's attributes (an id, say) land on the button, merged with the props that open the menu
-->
<template>
  <v-menu location="bottom end">
    <template #activator="{ props: menuProps }">
      <v-btn
        v-bind="mergeProps(menuProps, $attrs)"
        :icon="selectedIcon"
        variant="text"
        density="comfortable"
        :aria-label="labels.themeMenu.theme"
      />
    </template>
    <v-card min-width="160" class="fr-theme-menu pa-2">
      <v-list density="compact" nav role="menu" :aria-label="labels.themeMenu.theme">
        <v-list-item
          v-for="option in options"
          :key="option.value"
          role="menuitemradio"
          :aria-checked="String(props.modelValue === option.value)"
          :prepend-icon="option.icon"
          :title="option.title"
          :active="props.modelValue === option.value"
          @click="emit('update:modelValue', option.value)"
        />
      </v-list>
    </v-card>
  </v-menu>
</template>

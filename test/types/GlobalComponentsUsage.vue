<!--
  Never run: vue-tsc checks it during `npm run typecheck`. Nothing is imported here, so every
  <fr-*> tag resolves through the GlobalComponents types that FeralComponents' registration
  relies on. With an import in scope, the tag would resolve to the import instead
-->
<template>
  <fr-card title="Global" padding="small" raised />
  <fr-alert title="Global" type="info" />
  <fr-app-logo :size="22" />
  <fr-command-palette :open="false" :items="[{ value: 'home', title: 'Home' }]" />
  <fr-app-navigation-drawer
    title="Global"
    active-view="home"
    :sections="[{ items: [{ value: 'home', title: 'Home' }] }]"
    rail
  />
  <fr-app-shell
    title="Global"
    storage-prefix="global"
    active-view="home"
    :sections="[{ items: [{ value: 'home', title: 'Home' }] }]"
  >
    <template #default="{ activeView }">{{ activeView }}</template>
  </fr-app-shell>
  <fr-app-frame title="Global" subtitle="Frame" storage-prefix="global">
    <template #toolbar>Help</template>
    View
  </fr-app-frame>
  <fr-app-settings-menu id="settings"><fr-list-item title="Global" /></fr-app-settings-menu>
  <fr-app-user-menu name="Ada Lovelace" detail="Admin" />
  <fr-theme-menu id="theme" model-value="system" />
  <fr-autocomplete :options="['Tomato', 'Basil']" label="Global" />
  <fr-avatar text="EH" size="small" />
  <fr-back-to-top :threshold="200" label="Top" />
  <fr-fab icon="mdi-plus" label="Add a plot" location="top-start" extended />
  <fr-badge :content="3">Inbox</fr-badge>
  <fr-breadcrumbs :items="[{ title: 'Home', href: '/' }, { title: 'Tomato' }]" />
  <fr-btn label="Save" color="primary" />
  <fr-button-group label="Actions"><fr-btn label="Save" /></fr-button-group>
  <fr-checkbox label="Climbing" />
  <fr-chip label="Tomato" />
  <fr-chip-group :options="['Tall', 'Short']" wrap />
  <fr-code-block>npm test</fr-code-block>
  <fr-chart-frame :height="200" label="Latency" />
  <fr-container fluid>
    <fr-row spacing="none"><fr-col cols="6">Global</fr-col></fr-row>
  </fr-container>
  <fr-data-table :columns="[{ label: 'Name', key: 'name' }]" :items="[{ name: 'Tomato' }]">
    <template #cell.name="{ item }">{{ item.name }}</template>
  </fr-data-table>
  <fr-dialog title="Global" closable>Body</fr-dialog>
  <fr-confirmation-dialog title="Delete it?" message="Gone for good" @confirm="() => {}" />
  <fr-divider>or</fr-divider>
  <fr-fade-in><p>Fading</p></fr-fade-in>
  <fr-file-field label="Global" accept=".csv" />
  <fr-icon icon="mdi-sprout" size="small" color="contrast" label="Growing" />
  <fr-icon-btn icon="mdi-pencil" label="Edit" />
  <fr-image src="/logo.png" alt="Logo" width="250" class="mx-auto" />
  <fr-image-gallery :images="[{ src: '/logo.png', caption: 'Logo' }]" label="Logos" />
  <fr-list nav padding="none">Rows</fr-list>
  <fr-list-header :heading-level="3">Herbs</fr-list-header>
  <fr-list-item title="Basil" icon="mdi-leaf" to="/plants/2" />
  <fr-menu location="right" open-on-hover keep-open>Menu</fr-menu>
  <fr-overlay location="top-end" dimmed>Paid</fr-overlay>
  <fr-prose variant="body1"><p>Global</p></fr-prose>
  <fr-scroll-area max-height="70vh" label="Global">Global</fr-scroll-area>
  <fr-segmented-control :options="['Day', 'Week']" model-value="Day" label="Global" />
  <fr-sidebar aside-label="Global" fill="main"><template #aside>Menu</template>Global</fr-sidebar>
  <fr-splitter :model-value="40" label="Global" />
  <fr-page title="Global" :max-width="1200">Content</fr-page>
  <fr-page-title title="Global" tag="h2" />
  <fr-progress-bar :value="40" color="success" />
  <fr-select :options="['Weekly']" label="Global" />
  <fr-skeleton variant="article" />
  <fr-slider :model-value="40" label="Global" />
  <fr-spacer tag="span" />
  <fr-spinner color="primary" />
  <fr-surface padding="small" raised accent="success">Global</fr-surface>
  <fr-stamp text="Global" color="info" src="/board.png" alt="Board" />
  <fr-steps :steps="['Order', 'Ship']" model-value="Order" orientation="vertical" />
  <fr-table hover>
    <tbody>
      <tr>
        <td>Global</td>
      </tr>
    </tbody>
  </fr-table>
  <fr-tabs :options="['Details', 'History']" grow />
  <fr-tile color="success" status-label="Passed">Global</fr-tile>
  <fr-tile-actions shown />
  <fr-text-field label="Global" clearable />
  <fr-color-field label="Global colour" clearable required />
  <fr-file-drop-zone label="Global photos" multiple @add="(files) => files.length" />
  <fr-textarea label="Global" :rows="4" auto-grow />
  <fr-diary :records="['2026-05-01']" :date-of="(day) => day">
    <template #day="{ records }">{{ records.join(', ') }}</template>
  </fr-diary>
  <fr-timeline :items="[{ what: 'Sowed', tone: 'success' }]" color="tone" size="small">
    <template #item="{ item }">{{ item.what }}</template>
  </fr-timeline>
  <fr-snackbar-queue :model-value="['Global']" timeout="2000" />
  <fr-toggle-switch :model-value="true" label="Global" size="small" />
  <fr-tooltip text="Global" location="bottom"><fr-btn label="Hover" /></fr-tooltip>
  <fr-tree :items="[{ id: 1, title: 'Global' }]" label="Global" size="small" />
  <fr-field-defaults-provider label-position="inside">
    <fr-text-field label="Global" label-position="above" />
  </fr-field-defaults-provider>
  <fr-field-group label="Global" size="small"><input /></fr-field-group>
  <fr-grid :max-columns="2"><div>Global</div></fr-grid>
  <fr-inline justify="space-between" wrap><div>Global</div></fr-inline>
  <fr-stack :max-width="480" grow-last><div>Global</div></fr-stack>
  <fr-display-scale size="large"><p>Global</p></fr-display-scale>
  <fr-text variant="h3" weight="bold" color="danger" truncate="start">Global</fr-text>
  <fr-copy-field text="a1b2c3d4e5f6" truncate tooltip :start-length="4" />
  <fr-checkbox-group label="Crops" :options="['Basil', { label: 'Leek', value: 2 }]" />
  <fr-date-range-field label="Season" :model-value="['2026-03-01', '2026-10-31']" clearable />
  <fr-date-field label="Sown" model-value="2026-03-01" clearable />
  <fr-form validate-on="submit"><fr-file-field label="In a form" /></fr-form>
  <fr-accordion density="compact" multiple>
    <fr-accordion-panel title="Global" text="Body" :value="2" />
  </fr-accordion>

  <!-- @vue-expect-error a card's variant is flat, tonal or outlined -->
  <fr-card variant="elevated" />
  <!-- @vue-expect-error density is 'compact' or unset -->
  <fr-accordion density="comfortable" />
  <!-- @vue-expect-error size is a number of pixels -->
  <fr-app-logo size="large" />
  <!-- @vue-expect-error name is required -->
  <fr-app-user-menu detail="Admin" />
  <!-- @vue-expect-error not one of the themes -->
  <fr-theme-menu model-value="sepia" />
  <!-- @vue-expect-error sections is required -->
  <fr-app-navigation-drawer title="Global" active-view="home" />
  <!-- @vue-expect-error storagePrefix is required -->
  <fr-app-shell title="Global" active-view="home" :sections="[]" />
  <!-- @vue-expect-error an item needs a title -->
  <fr-command-palette :items="[{ value: 'home' }]" />
  <!-- @vue-expect-error danger, not error -->
  <fr-alert type="error" />
  <!-- @vue-expect-error size is 'small', 'large' or unset -->
  <fr-autocomplete size="x-large" />
  <!-- @vue-expect-error threshold is a number of pixels -->
  <fr-back-to-top threshold="200" />
  <!-- @vue-expect-error a FAB's label is required -->
  <fr-fab icon="mdi-plus" />
  <!-- @vue-expect-error an avatar size is pixels or a named size -->
  <fr-avatar size="huge" />
  <!-- @vue-expect-error a badge's max is a number -->
  <fr-badge :content="120" max="99" />
  <!-- @vue-expect-error breadcrumb items are objects with a title -->
  <fr-breadcrumbs :items="['Home', 'Tomato']" />
  <!-- @vue-expect-error a button's variant is filled, tonal or text -->
  <fr-btn variant="not-a-variant" />
  <!-- @vue-expect-error a button group is large or standard -->
  <fr-button-group label="Actions" size="small" />
  <!-- @vue-expect-error a chart frame's height is pixels, a number -->
  <fr-chart-frame height="200px" />
  <!-- @vue-expect-error a checkbox's description is text -->
  <fr-checkbox :description="3" />
  <!-- @vue-expect-error a chip's variant is tonal, filled or text -->
  <fr-chip variant="not-a-variant" />
  <!-- @vue-expect-error chips in a group are x-small, small or large -->
  <fr-chip-group :options="['Tall']" size="tag" />
  <!-- @vue-expect-error a global column spans no more than the row's 12 -->
  <fr-col cols="13" />
  <!-- @vue-expect-error a global row's spacing is none or unset -->
  <fr-row spacing="huge" />
  <!-- @vue-expect-error fluid is a boolean -->
  <fr-container :fluid="'yes'" />
  <!-- @vue-expect-error a global table needs its columns -->
  <fr-data-table :items="[]" />
  <!-- @vue-expect-error size is sm, md, lg, xl or auto -->
  <fr-dialog size="huge" />
  <!-- @vue-expect-error title is required -->
  <fr-confirmation-dialog />
  <!-- @vue-expect-error a global divider stands upright by a boolean -->
  <fr-divider vertical="up" />
  <!-- @vue-expect-error group is a boolean -->
  <fr-fade-in :group="'yes'" />
  <!-- @vue-expect-error size is 'small', 'large' or unset -->
  <fr-file-field size="x-large" />
  <!-- @vue-expect-error v-model is the form's validity: a boolean or null -->
  <fr-form :model-value="'yes'" />
  <!-- @vue-expect-error a global icon must be named -->
  <fr-icon size="small" />
  <!-- @vue-expect-error a global image needs its alt text -->
  <fr-image src="/logo.png" />
  <!-- @vue-expect-error a gallery's aspect ratio is a number, width over height -->
  <fr-image-gallery :images="[]" label="Logos" aspect-ratio="4:3" />
  <!-- @vue-expect-error a global list's nav is a boolean -->
  <fr-list :nav="'yes'" />
  <!-- @vue-expect-error a global list heading is h2 to h6 -->
  <fr-list-header :heading-level="7" />
  <!-- @vue-expect-error a global row is dimmed by a boolean -->
  <fr-list-item :dimmed="'yes'" />
  <!-- @vue-expect-error a global menu opens at bottom, top, left or right, not end -->
  <fr-menu location="end" />
  <!-- @vue-expect-error a global overlay fades on hover by a boolean -->
  <fr-overlay :fade-on-hover="'yes'" />
  <!-- @vue-expect-error global prose is body1 or body2 -->
  <fr-prose variant="h1" />
  <!-- @vue-expect-error a global scroll area's height is a length -->
  <fr-scroll-area :height="[200]" />
  <!-- @vue-expect-error a global segmented control is small, large or unset -->
  <fr-segmented-control :options="[]" size="x-large" />
  <!-- @vue-expect-error a global sidebar's side is start or end -->
  <fr-sidebar side="top" />
  <!-- @vue-expect-error a global splitter's direction is row or column -->
  <fr-splitter direction="vertical" label="Global" />
  <!-- @vue-expect-error indeterminate is a boolean -->
  <fr-progress-bar :indeterminate="'yes'" />
  <!-- @vue-expect-error size is 'small', 'large' or unset -->
  <fr-select size="x-large" />
  <!-- @vue-expect-error a global skeleton's variant is one of its shapes -->
  <fr-skeleton variant="table" />
  <!-- @vue-expect-error a global slider's value is a number -->
  <fr-slider model-value="40" />
  <!-- @vue-expect-error tag is an element's name -->
  <fr-spacer :tag="3" />
  <!-- @vue-expect-error a global spinner's size is pixels or a size's name -->
  <fr-spinner size="medium" />
  <!-- @vue-expect-error a global surface's padding is none, small, medium or large -->
  <fr-surface padding="default" />
  <!-- @vue-expect-error a global stamp's colour is one of its four tones -->
  <fr-stamp color="red" />
  <!-- @vue-expect-error global steps are laid out horizontally or vertically -->
  <fr-steps :steps="['Order']" orientation="diagonal" />
  <!-- @vue-expect-error a global table's size is large or unset -->
  <fr-table size="small" />
  <!-- @vue-expect-error global tabs are small or unset -->
  <fr-tabs :options="['Details']" size="large" />
  <!-- @vue-expect-error a globally registered tile's padding is none, small or medium -->
  <fr-tile color="success" padding="large" />
  <!-- @vue-expect-error global tile actions are shown or not, a boolean -->
  <fr-tile-actions shown="always" />
  <!-- @vue-expect-error dateOf returns a date string, timestamp or Date -->
  <fr-diary :records="[1]" :date-of="(n) => n > 0" />
  <!-- @vue-expect-error a global timeline's colour key is one of the items' fields -->
  <fr-timeline :items="[{ what: 'Sowed' }]" color="tone" />
  <!-- @vue-expect-error displayStrategy is 'hold' or 'overflow' -->
  <fr-snackbar-queue display-strategy="stack" />
  <!-- @vue-expect-error a global toggle switch's v-model is a boolean -->
  <fr-toggle-switch model-value="on" />
  <!-- @vue-expect-error a global tooltip shows top, bottom, left or right -->
  <fr-tooltip text="Global" location="end" />
  <!-- @vue-expect-error size is 'small' or unset -->
  <fr-tree size="large" />
  <!-- @vue-expect-error the defaults' label position is above or inside -->
  <fr-field-defaults-provider label-position="floating" />
  <!-- @vue-expect-error size is 'small' or 'large' -->
  <fr-field-group size="default" />
  <!-- @vue-expect-error gap is 'small' or unset -->
  <fr-grid gap="large" />
  <!-- @vue-expect-error not one of the justifications -->
  <fr-inline justify="between" />
  <!-- @vue-expect-error max-width is a number or a string -->
  <fr-stack :max-width="true" />
  <!-- @vue-expect-error not one of the variants -->
  <fr-text variant="body3" />
  <!-- @vue-expect-error text is required -->
  <fr-copy-field />
  <!-- @vue-expect-error label-icon-color is a tone -->
  <fr-checkbox-group label-icon-color="neutral" />
  <!-- @vue-expect-error a date field's day is a string -->
  <fr-date-field :model-value="20260301" />
  <!-- @vue-expect-error a panel's disabled is a boolean -->
  <fr-accordion-panel :disabled="'yes'" />
</template>

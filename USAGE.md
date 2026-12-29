# Choosing a component

This guide tells you which `Fr*` component to use for a need. Read it before you build a screen
with `@feral-auth/vue-components`. The README gives each component's props, slots and defaults:
find a component there by its name, under "Components".

People and AI agents read this guide. Each rule is one short sentence. "Use X" means
X is the correct choice. "Not for" names a need that another component meets.

## Rules for every screen

1. Use only `Fr*` components. Do not use a Vuetify component (`v-btn`, `v-card`...) or a plain
   element where an `Fr*` component meets the need.
2. Do not write CSS to change how a component looks. Use its props. The defaults are the house
   look, so most screens need no props for look at all.
3. Do not add `class="pa-4"`, `ma-2` or other spacing classes around components. The layout
   components (section 3) set the space between things.
4. When no component meets the need, make the feature simpler with the components that exist. If
   that loses too much, record the gap as a request for this library. Do not build a local
   replacement.
5. Give a name to every control that shows only an icon (`label` on `FrIconBtn`, `FrFab`,
   `FrButtonGroup`). Screen readers cannot read an icon.

## 1. Frame the app

| Need                                         | Use                     | Not for                       |
| -------------------------------------------- | ----------------------- | ----------------------------- |
| The frame of a signed-in app                 | `FrAppShell`            | pages before sign-in          |
| The frame of a page before sign-in, or a 404 | `FrAppFrame`            | the signed-in app             |
| The signed-in user's menu in the toolbar     | `FrAppUserMenu`         |                               |
| Text in another language                     | `FrLabelsProvider`      | the app's own text            |
| A search over views and actions              | `FrCommandPalette`      | filtering a list on one page  |
| The navigation drawer                        | `FrAppNavigationDrawer` | an app that uses `FrAppShell` |
| A settings menu in the toolbar               | `FrAppSettingsMenu`     | an app that uses `FrAppShell` |
| A theme picker                               | `FrThemeMenu`           | an app that uses a frame      |
| The Feral logo                               | `FrAppLogo`             | an app that uses a frame      |

- Put `FrAppShell` or `FrAppFrame` at the root of the app. Each renders its own `v-app`.
- `FrAppShell` holds a drawer, a theme menu, a command palette (Ctrl+K) and the toasts. Do not add
  them again. Give its `settings` slot rows to get a settings menu.
- Use `FrAppNavigationDrawer`, `FrAppSettingsMenu`, `FrThemeMenu`, `FrAppLogo` and
  `FrCommandPalette` alone only in a frame of your own.

## 2. Lay out a page

| Need                                      | Use             | Not for                   |
| ----------------------------------------- | --------------- | ------------------------- |
| A page with a title                       | `FrPage`        |                           |
| A title without the page around it        | `FrPageTitle`   | a page (use `FrPage`)     |
| Content without a title, or a narrow form | `FrContainer`   | a page with a title       |
| The trail to the current page             | `FrBreadcrumbs` | the app's main navigation |

- Start each view with `FrPage`. Put its buttons in the `actions` slot.
- Give `FrPage` a `max-width` to keep a form or a text page narrow.

## 3. Arrange things

| Need                                             | Use                | Not for                         |
| ------------------------------------------------ | ------------------ | ------------------------------- |
| Things one under another                         | `FrStack`          |                                 |
| Things side by side in one line                  | `FrInline`         | columns of equal width          |
| Cards or tiles of equal width that wrap          | `FrGrid`           | spans of different widths       |
| Columns of set widths on a 12-column grid        | `FrRow` + `FrCol`  | cards of equal width (`FrGrid`) |
| Columns in proportions, such as 2 to 1           | `FrGrid` `weights` |                                 |
| A narrow menu or filter list beside main content | `FrSidebar`        | two panes the user resizes      |
| Two panes the user resizes                       | `FrSplitter`       | a fixed aside (`FrSidebar`)     |
| Push the next item to the end of a flex row      | `FrSpacer`         | space between items (use a gap) |
| A line between sections                          | `FrDivider`        | space between cards             |
| Content that scrolls inside a fixed height       | `FrScrollArea`     | the whole page                  |

- Use `FrStack` and `FrInline` for most layouts. They set a 12px gap. `gap="small"` sets 4px.
- `FrGrid` finds the number of columns from its width. Do not count columns for each breakpoint.
- Put a wide table or chart in `FrScrollArea` so that it scrolls across on a phone.

## 4. Group content on a surface

| Need                                                 | Use                                | Not for                            |
| ---------------------------------------------------- | ---------------------------------- | ---------------------------------- |
| A section with a title, content and buttons          | `FrCard`                           | a plain background                 |
| A plain, rounded background for a region             | `FrSurface`                        | a section with a title             |
| A small block whose colour tells a status, in a grid | `FrTile`                           | a section with a title             |
| Buttons that show on a tile when it is hovered       | `FrTileActions`                    | buttons on a card (`actions` slot) |
| Sections that open one at a time                     | `FrAccordion` + `FrAccordionPanel` | views of equal weight              |
| Views of equal weight, one shown at a time           | `FrTabs`                           | steps in an order (`FrSteps`)      |

- Use `FrCard` for most content. Give it `padding="none"` when a table or a list fills it.
- Put the card's buttons in its `actions` slot. They become text buttons there.
- Give an `FrTile` a `status-label`, because a colour alone tells a screen reader nothing.

## 5. Show text and media

| Need                                               | Use              | Not for                             |
| -------------------------------------------------- | ---------------- | ----------------------------------- |
| A line or a paragraph of text, or a link in text   | `FrText`         | long documents                      |
| A document in markup: headings, lists, links       | `FrProse`        | one line of text                    |
| Code or output, shown exactly as written           | `FrCodeBlock`    | a value to copy                     |
| A value with a copy button, such as an id or a key | `FrCopyField`    | a field the user edits              |
| One picture                                        | `FrImage`        | many photos                         |
| Many photos that open full size                    | `FrImageGallery` | one picture                         |
| A person or a thing as a circle with a picture     | `FrAvatar`       | an icon alone                       |
| An icon                                            | `FrIcon`         | a button with an icon (`FrIconBtn`) |
| A chart                                            | `FrChartFrame`   |                                     |
| Large words at a tilt, such as Embargo             | `FrStamp`        | a status message (`FrAlert`)        |
| A screen read from across a room                   | `FrDisplayScale` | a normal page                       |

- Use `FrText` for headings and text. Do not use Vuetify type classes (`text-h5`) on a `div`.
- Do not use `v-html` for content that the app holds as data. Render it with `FrText`.
- Give `FrCopyField` `show-button="always"` when the user is there to copy the value, such as a
  secret shown once. Leave it off for ids in a table or among other details.
- Give `FrChartFrame` a `label` that says what the chart shows.

## 6. Show many records

| Need                                                    | Use                     | Not for                    |
| ------------------------------------------------------- | ----------------------- | -------------------------- |
| Records in columns, sorted and in pages                 | `FrDataTable`           | rows you lay out yourself  |
| A table whose rows you write yourself                   | `FrTable`               | sorting and pages built in |
| Records as rows of a title, a line under it and buttons | `FrList` + `FrListItem` | data in columns            |
| A heading between groups of list rows                   | `FrListHeader`          |                            |
| Records nested under one another                        | `FrTree`                | a flat list                |
| Events in time order down a line                        | `FrTimeline`            | records grouped by day     |
| Records grouped by day, one day shown at a time         | `FrDiary`               | a short list of events     |

- Use `FrDataTable` when the user sorts, searches or pages records. Use `FrTable` for a short
  table, or when you need full control of each row.
- Put the buttons for one row in a column of `FrIconBtn`s, through the `cell.<key>` slot.
- Show an empty table with its `empty-text`. Do not hide the table.

## 7. Mark status

| Need                                          | Use            | Not for                                 |
| --------------------------------------------- | -------------- | --------------------------------------- |
| A short label, such as a status or a tag      | `FrChip`       | a choice the user makes (`FrChipGroup`) |
| A count or a dot on the corner of an icon     | `FrBadge`      | a label in text (`FrChip`)              |
| A hint on hover and focus, around a component | `FrTooltip`    |                                         |
| A hint on hover and focus, on any element     | `v-fr-tooltip` |                                         |

- Put many `FrChip`s in an `FrInline` with `wrap`.
- Do not put text that the user must read only in a tooltip. A touch screen cannot hover.

## 8. Start an action

| Need                                              | Use             | Not for                                   |
| ------------------------------------------------- | --------------- | ----------------------------------------- |
| A button with text                                | `FrBtn`         | a button with only an icon                |
| A button with only an icon, such as Edit in a row | `FrIconBtn`     | the main action of a page                 |
| Related buttons joined into one bar               | `FrButtonGroup` | picking one option (`FrSegmentedControl`) |
| The main action of a screen, in a corner          | `FrFab`         | a page that has an `actions` slot         |
| A button that scrolls back to the top             | `FrBackToTop`   |                                           |
| A list of actions that opens from a button        | `FrMenu`        | picking a value for a form (`FrSelect`)   |

- Use `FrBtn` with no props for the main action. It is primary and filled.
- Give a button that deletes `color="danger"`.
- Put a page's buttons in `FrPage`'s `actions` slot, and a card's in its `actions` slot.

## 9. Collect input

| Need                                             | Use                       | Not for                         |
| ------------------------------------------------ | ------------------------- | ------------------------------- |
| A form that checks its fields before it saves    | `FrForm`                  |                                 |
| One line of text, a number, an email             | `FrTextField`             | many lines                      |
| Many lines of text                               | `FrTextarea`              | one line                        |
| A colour                                         | `FrColorField`            |                                 |
| One day                                          | `FrDateField`             | a range of days                 |
| A range of days                                  | `FrDateRangeField`        | one day                         |
| A time of day                                    | `FrTimeField`             |                                 |
| Files, as one field among others                 | `FrFileField`             | a form that is mainly an upload |
| Files, when adding them is the main task         | `FrFileDropZone`          | one field among others          |
| A label and help text over a control of your own | `FrFieldGroup`            | a field that has its own label  |
| The same defaults for every field in a part      | `FrFieldDefaultsProvider` |                                 |

- Put fields in an `FrForm`. Its `submit` event tells you whether all fields passed. Save only
  when they passed.
- Put the fields in an `FrStack`. Do not add space between them.
- Use the field's `label` prop. Do not write a label above the field yourself.

## 10. Pick from options

| Need                                         | Use                  | Not for                             |
| -------------------------------------------- | -------------------- | ----------------------------------- |
| One option from a long list, in a form       | `FrSelect`           | 2 to 5 options that stay in view    |
| One option from a long list, found by typing | `FrAutocomplete`     | a short list                        |
| One option from 2 to 5, all in view          | `FrSegmentedControl` | a filter over a list                |
| Filters over a list, one or more             | `FrChipGroup`        | a value saved in a form             |
| Some options from a short list, in a form    | `FrCheckboxGroup`    | a long list (`FrSelect` `multiple`) |
| Yes or no, saved with a form                 | `FrCheckbox`         | a setting that applies at once      |
| On or off, applied at once                   | `FrToggleSwitch`     | a choice saved with a form          |
| A number in a range                          | `FrSlider`           | an exact number (`FrTextField`)     |

- Use `FrAutocomplete` when the list has more than about 10 options.
- Use `FrSegmentedControl` to change a view, such as Day, Week and Month on a chart.

## 11. Ask or confirm

| Need                                            | Use                    | Not for                |
| ----------------------------------------------- | ---------------------- | ---------------------- |
| A form or content over the page                 | `FrDialog`             | one yes-or-no question |
| One question before an action, such as a delete | `FrConfirmationDialog` | a form                 |

- Ask with `FrConfirmationDialog` before an action that cannot be undone. Give it
  `confirm-color="danger"` for a delete.
- Use `FrDialog`'s `confirm-text` for the Save button of a form. Close the dialog yourself when the
  save is done.

## 12. Tell the user something

| Need                                   | Use               | Not for                        |
| -------------------------------------- | ----------------- | ------------------------------ |
| A message that stays on the page       | `FrAlert`         | the result of an action        |
| The result of an action, such as Saved | `useToast()`      | a message the user must act on |
| Toasts in an app without a frame       | `FrSnackbarQueue` | an app that uses a frame       |

- Call `useToast()` and then `success('Saved')`, `danger(...)`, `info(...)` or `warning(...)`.
  `FrAppShell` and `FrAppFrame` show the toasts.
- Without a frame, put one `FrSnackbarQueue` with no `v-model` at the root of the app. It shows
  the toasts from `useToast()`.
- Use `FrAlert` for an error that stops the page from working, such as a failed load. Put a Retry
  button in its `action` slot.

## 13. Show progress or loading

| Need                                             | Use             | Not for                          |
| ------------------------------------------------ | --------------- | -------------------------------- |
| Content that is loading, with a known shape      | `FrSkeleton`    | a task that takes time           |
| A wait of unknown length, in a small area        | `FrSpinner`     | a page of content (`FrSkeleton`) |
| How far a task has gone, or a wait along an edge | `FrProgressBar` |                                  |
| The steps of a process, such as a wizard         | `FrSteps`       | views of equal weight (`FrTabs`) |

- Before you add a separate spinner, use the `loading` prop of a table or a button, or the
  `confirm-loading` prop of a dialog.

## 14. Effects

| Need                                                   | Use         | Not for               |
| ------------------------------------------------------ | ----------- | --------------------- |
| Content that fades in when it shows                    | `FrFadeIn`  | movement              |
| Content over the whole window that clicks pass through | `FrOverlay` | a dialog (`FrDialog`) |

## Recipes

### A view with cards

```vue
<fr-page title="Garden beds" subtitle="Spring 2027">
  <template #actions><fr-btn label="Add bed" @click="add" /></template>
  <fr-grid>
    <fr-card v-for="bed in beds" :key="bed.id" :title="bed.name">
      <fr-text>{{ bed.notes }}</fr-text>
      <template #actions><fr-btn label="Open" :to="`/beds/${bed.id}`" /></template>
    </fr-card>
  </fr-grid>
</fr-page>
```

### A table of records

```vue
<fr-page title="Users">
  <fr-card padding="none">
    <fr-data-table
      label="Users"
      :columns="[
        { key: 'username', label: 'Username' },
        { key: 'actions', label: '', sortable: false, align: 'end' },
      ]"
      :items="users"
      item-value="userId"
      :loading="loading"
    >
      <template #cell.actions="{ item }">
        <fr-icon-btn icon="mdi-pencil" :label="`Edit ${item.username}`" @click="edit(item)" />
      </template>
    </fr-data-table>
  </fr-card>
</fr-page>
```

### A form in a dialog

```vue
<!-- save() closes the dialog (open = false) when it is done -->
<fr-dialog
  v-model="open"
  title="Add plant"
  confirm-text="Save"
  :confirm-loading="saving"
  @confirm="form?.validate().then((valid) => valid && save())"
>
  <template #activator="{ props }"><fr-btn v-bind="props" label="Add plant" /></template>
  <fr-form ref="form">
    <fr-stack>
      <fr-text-field v-model="name" label="Name" required :rules="[required]" />
      <fr-select v-model="bed" label="Bed" :options="beds" />
    </fr-stack>
  </fr-form>
</fr-dialog>
```

### A delete with a question first

```vue
<fr-confirmation-dialog
  title="Delete this bed?"
  message="Its plantings go too."
  confirm-text="Delete"
  confirm-color="danger"
  @confirm="remove(bed)"
>
  <template #activator="{ props }">
    <fr-icon-btn v-bind="props" icon="mdi-delete" :label="`Delete ${bed.name}`" />
  </template>
</fr-confirmation-dialog>
```

### Filters beside a list

```vue
<fr-sidebar aside-label="Filters">
  <template #aside>
    <fr-card title="Filters" title-size="small">
      <fr-chip-group v-model="kinds" :options="allKinds" multiple clearable wrap />
    </fr-card>
  </template>
  <fr-card padding="none">
    <fr-list>
      <fr-list-item v-for="plant in shown" :key="plant.id" :title="plant.name" />
    </fr-list>
  </fr-card>
</fr-sidebar>
```

## Helpers

Use these functions. Do not write your own date or number formats.

| Need                                          | Use                                           |
| --------------------------------------------- | --------------------------------------------- |
| A date or a time, in the viewer's locale      | `formatDate`, `formatDateTime`                |
| A time as "5m ago"                            | `formatRelativeTime`                          |
| A length of time, or an age                   | `formatDuration`, `formatAge`                 |
| A dash in place of a missing value            | `orDash`                                      |
| A long id shortened in the middle             | `truncateMiddle`, or `FrCopyField` `truncate` |
| A message to the user after an action         | `useToast`                                    |
| Whether the screen is wide, or the theme dark | `useScreen`                                   |

The README gives each helper's details under "Helpers".

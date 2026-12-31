# @feral-auth/vue-components

`Fr*` wrappers around [Vuetify](https://vuetifyjs.com) 4 components, sharing one design and theme
across the feral apps.

Choosing a component? Read [USAGE.md](USAGE.md) first. It says which component meets each need.

## Install

```sh
npm install @feral-auth/vue-components vue vuetify @mdi/font
```

`vue` (^3.5) and `vuetify` (^4.3) are peer dependencies: the app owns its single copy of each.
`@mdi/font` is optional, and needed only for the mdi icons the theme is set up to use.

It is a private package of the `@feral-auth` npm org, so installing it needs an npm login that
belongs to the org. It is pre-1.0: a minor or patch release may change a component's props,
slots or defaults, so pin an exact version (`npm install --save-exact`).

## Set up

```ts
import '@mdi/font/css/materialdesignicons.css';
import 'vuetify/styles';
import '@feral-auth/vue-components/styles.css';
import { createApp } from 'vue';
import { createVuetify } from 'vuetify';
import { createFeralVuetifyOptions, FeralComponents } from '@feral-auth/vue-components';

createApp(App)
  .use(createVuetify(createFeralVuetifyOptions()))
  .use(FeralComponents) // optional: registers every Fr* component globally
  .mount('#app');
```

`FeralComponents` takes the app-wide defaults as options. `{ labelPosition: 'inside' }` puts the
labels of the fields with a box inside them (see `FrFieldDefaultsProvider`):
`.use(FeralComponents, { labelPosition: 'inside' })`.

`styles.css` holds the few rules the components can't get from Vuetify's classes (the build
gathers the components' `<style>` blocks into it). Import it once, after `vuetify/styles`.

Vuetify registers none of its own components or directives by default. Register them in the app as usual,
with `vite-plugin-vuetify`'s auto-import or by passing them in:
`createFeralVuetifyOptions({ components, directives })`. The `Fr*` components import the Vuetify
parts they use themselves, so they work either way.

`createFeralVuetifyOptions(options?)` returns Vuetify options holding:

- the feral themes that the app selects with `themes` (see below);
- the mdi icon set.

The function merges the other options deeply, so an app changes only what it names, e.g.
`createFeralVuetifyOptions({ theme: { defaultTheme: 'feralLight' } })`.

### Themes

The library supplies these themes:

| Id              | Vuetify name        | Kind  | Look                                                      |
| --------------- | ------------------- | ----- | --------------------------------------------------------- |
| `dark`          | `feralDark`         | dark  | Vuetify 4.3's own dark colours                            |
| `light`         | `feralLight`        | light | Vuetify 4.3's own light colours                           |
| `dim`           | `feralDim`          | dark  | Lighter grey-blue surfaces and softer colours than `dark` |
| `high-contrast` | `feralHighContrast` | dark  | Black background. Each colour has a 7:1 contrast or more  |

The library writes out each palette, so every app gets the same colours and a Vuetify upgrade
can't change them.

Give `themes` to select the themes that the app uses:

```ts
createVuetify(createFeralVuetifyOptions({ themes: ['dark', 'light', 'dim'] }));
```

- The app registers only the themes in the list. If you do not give `themes`, the app gets
  `['dark', 'light']`.
- The first theme is the default theme. A `theme.defaultTheme` in the options replaces it.
- An empty list, or an id that is not in the table, causes an error.
- The theme menu (in `FrThemeMenu`, `FrAppShell` and `FrAppFrame`) shows the themes in the order
  of the list. Then it shows System.
- System follows the light or dark setting of the device. It uses the first light theme and the
  first dark theme in the list. The menu shows System only if the list has a light theme and a
  dark theme.
- `FrAppShell` and `FrAppFrame` ignore a stored theme that is not in the list, and use the
  default theme.
- The command palette of `FrAppShell` changes to the first theme of the other kind (light or
  dark). The palette shows this command only if the list has a light theme and a dark theme.

`feralThemes` gives the id, Vuetify name, title, icon and definition of each theme.

## Components

Each `Fr*` component wraps one Vuetify component (or, for `FrCodeBlock`, a plain element). Its props, attributes and events reach the
Vuetify component, and it's typed with that component's props. Where a component has slots of its
own, they're laid out for you, so content never needs a Vuetify component around it. Each one's
root carries a class named after it (`fr-card`, `fr-accordion-panel`...) to style or select by.
The wrapper's defaults are structural (how it looks, never how it behaves), and anything the
caller passes wins.

| Component                 | Wraps                                  | Slots                                                          | Defaults                                                                    |
| ------------------------- | -------------------------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `FrAccordion`             | `VExpansionPanels`                     | default, holding the panels                                    | `FrCard`'s look, fixed: flat, `rounded="lg"`                                |
| `FrAccordionPanel`        | `VExpansionPanel`                      | `title`, default                                               | none: it takes its look from `FrAccordion`                                  |
| `FrAlert`                 | `VAlert`                               | `title`, default, `action`                                     | tonal, `rounded="lg"`, fixed; standard height unless `size="small"`         |
| `FrAppFrame`              | `VApp` + `VAppBar`                     | default, the view; `toolbar`                                   | `FrAppShell`'s bar; a theme menu only with `storage-prefix`                 |
| `FrAppLogo`               | an `<svg>`                             | none                                                           | 18px; decorative, hidden from screen readers                                |
| `FrAppNavigationDrawer`   | `VNavigationDrawer`                    | `footer`                                                       | the logo and name over the links; a 64px rail of icons                      |
| `FrAppSettingsMenu`       | `VMenu` + a cog button                 | default, the rows                                              | stays open on a click inside                                                |
| `FrAppShell`              | `VApp` + a drawer, a bar, a palette    | default, the view; `toolbar`, `settings`...                    | choices kept in localStorage; the command palette on Ctrl+K                 |
| `FrAppUserMenu`           | `VMenu` + an `FrAvatar`                | default, the rows                                              | the user's initials; opens below, headed by the name                        |
| `FrAutocomplete`          | `FrFieldGroup` + `VAutocomplete`       | `option`                                                       | as `FrTextField`; menu `<id>-menu`                                          |
| `FrAvatar`                | `VAvatar`                              | default, in place of `image`, `icon` or `text`                 | a see-through circle; `square` rounds it `lg`                               |
| `FrBackToTop`             | `FrFab`                                | none                                                           | an arrow up, bottom-end; shown past 400px                                   |
| `FrBadge`                 | `VBadge`                               | default, what it sits on                                       | `color="danger"`; inline when it wraps nothing                              |
| `FrBreadcrumbs`           | a `<nav>` + `VBreadcrumbs`             | none                                                           | compact, one line, chevrons, flush with the content                         |
| `FrBtn`                   | `VBtn`                                 | default, `icon`                                                | primary, filled, raised, `rounded="lg"`, fixed; text in action bars         |
| `FrButtonGroup`           | `VBtnGroup`                            | default, the `FrBtn`s                                          | divided, `rounded="lg"`, as tall as a lone `FrBtn`; flat buttons            |
| `FrCard`                  | `VCard`                                | `title`, `title-end`, `header-end`, default, `actions`...      | flat, `rounded="lg"`, padded 24px, fixed; text action buttons               |
| `FrChartFrame`            | a `<div>`                              | default, the chart; `summary`                                  | full width at `height`; an image named by `label`                           |
| `FrCheckbox`              | `VCheckbox`                            | `label`                                                        | compact, primary, fixed; a message takes space only when shown              |
| `FrCheckboxGroup`         | `FrFieldGroup` + an `FrCheckbox` each  | `append`                                                       | a row that wraps; `v-model` the ticked values                               |
| `FrChip`                  | `VChip`                                | default, in place of `label`                                   | a tonal pill, standard size, neutral unless `color` is set; fixed           |
| `FrChipGroup`             | `VChipGroup` + a `VChip` per option    | `option`                                                       | small tonal filter chips; one always picked unless `clearable`              |
| `FrCodeBlock`             | a `<pre>`                              | default, the code                                              | fixed-width, tinted, bordered, rounded; long lines wrap                     |
| `FrCol`                   | `VCol`                                 | default, the content                                           | shares the row equally unless given a span                                  |
| `FrColorField`            | `FrFieldGroup` + `VTextField`          | none                                                           | as `FrTextField`; a swatch opening a hex picker                             |
| `FrCommandPalette`        | `VDialog` + `VCard`                    | none                                                           | at the top of the page; every typed word must match                         |
| `FrConfirmationDialog`    | `FrDialog`                             | `activator`, default, in place of `message`                    | `size="small"`; Cancel and a primary confirm; closes on confirm             |
| `FrContainer`             | `VContainer`                           | default, the content                                           | fluid; `max-width` centres it; `fill-height`                                |
| `FrCopyField`             | a `<span>` + an `FrIconBtn`            | none                                                           | the whole text; `show-button="hover"`                                       |
| `FrDataTable`             | `VDataTable`                           | `top`, `actions`, `cell.<key>`, `empty`                        | compact, `hover`, fixed; bold headings; 10 rows a page; a padded header bar |
| `FrDateField`             | `FrTextField` + `VMenu`                | none                                                           | a calendar icon; a click on a day picks it and closes the calendar          |
| `FrDateRangeField`        | `FrTextField` + `VMenu`                | none                                                           | a calendar icon; presets beside the calendar                                |
| `FrDialog`                | `VDialog` + `VCard`                    | `activator`, default, `actions`                                | `size="medium"` (560px); primary action buttons                             |
| `FrDiary`                 | built from Fr parts                    | `day`, `actions`, `empty`                                      | none                                                                        |
| `FrDisplayScale`          | a `<div>`                              | default, what grows                                            | `size="large"`: body text from 1.1rem to 1.6rem                             |
| `FrDivider`               | `VDivider`                             | default, a label in the middle of the line                     | Vuetify's line, fixed; a small, quieter label                               |
| `FrFab`                   | `VBtn`, fixed in a corner              | none                                                           | large, raised, `rounded="lg"`, primary; 24px from the corner                |
| `FrFadeIn`                | `VFadeTransition`                      | default, what fades                                            | `appear`: it fades in on first render too                                   |
| `FrFieldDefaultsProvider` | renders only its slot                  | default, the fields it gives defaults                          | labels above; nested providers keep what they don't set                     |
| `FrFieldGroup`            | a `<label>` + content                  | `description`, default, the field(s)                           | `size="default"`                                                            |
| `FrFileDropZone`          | `FrFieldGroup` + a file `<input>`      | default, the chosen files                                      | a dashed area, 160px tall; an upload icon                                   |
| `FrFileField`             | `FrFieldGroup` + `VFileInput`          | none                                                           | as `FrTextField`; a paperclip icon; clearable                               |
| `FrGrid`                  | a CSS grid `<div>`                     | default, each child a cell                                     | 240px columns, 12px gap, stretched                                          |
| `FrForm`                  | `VForm`                                | default, the fields, given the form's state                    | none: it never submits the page                                             |
| `FrIcon`                  | `VIcon`                                | none                                                           | sized by the text, in its colour; `label` names it                          |
| `FrIconBtn`               | `FrBtn` with `icon`                    | none                                                           | text, neutral, small; `label` names it                                      |
| `FrImage`                 | `VImg`                                 | none                                                           | shown whole; fills its width, up to `width`                                 |
| `FrImageGallery`          | `FrGrid` + `FrDialog`                  | none                                                           | square thumbnails, 160px or wider; a large dialog                           |
| `FrInline`                | a flex row `<div>`                     | default, the children                                          | 12px gap, centred vertically                                                |
| `FrLabelsProvider`        | renders only its slot                  | default, the components it labels                              | English labels; nested providers merge                                      |
| `FrList`                  | `VList`                                | default, the rows                                              | compact, fixed; `nav` rounds and insets the rows                            |
| `FrListHeader`            | `VListSubheader`                       | default, the heading's text                                    | Vuetify's; a `<div>` unless `heading-level` makes it a heading              |
| `FrListItem`              | `VListItem`                            | `prepend`, `title`, `subtitle`, default, `append`              | compact; `detail` small and quieter; `highlighted` a primary edge           |
| `FrMenu`                  | `VMenu` + `FrList`                     | `activator`, default, in place of the list of `items`          | `location="bottom-start"`; closes on a click inside unless `keep-open`      |
| `FrOverlay`               | a fixed `<div>`                        | default, what it holds over the page                           | centred, `z-index: 2000`; clicks pass through                               |
| `FrPage`                  | `FrContainer` + `FrPageTitle`          | `subtitle`, `actions`, default                                 | fluid; the title 24px above the content                                     |
| `FrPageTitle`             | a `<div>` + an `<h1>`                  | `subtitle`, `actions`                                          | bold, `clamp(1.25rem, 2vw, 2rem)`, actions on the right                     |
| `FrProgressBar`           | `VProgressLinear`, or a `<div>`        | default, on a pill over the bar                                | primary, 4px, rounded unless `pinned`; fixed                                |
| `FrProse`                 | a `<div>`                              | default, the markup, in place of `html`                        | 14px body text, document spacing; links primary                             |
| `FrRow`                   | `VRow`                                 | default, the columns                                           | columns 12px apart; `spacing="none"` puts them edge to edge                 |
| `FrScrollArea`            | a `<div>`                              | default, what scrolls                                          | scrolls past `max-height` or `height`; a region when labelled               |
| `FrSegmentedControl`      | `FrFieldGroup` + `VBtnToggle`          | `option`                                                       | bordered, divided, as tall as an `FrBtn`; picked filled primary             |
| `FrSelect`                | `FrFieldGroup` + `VSelect`             | `option`, `selection`                                          | as `FrTextField`; menu `<id>-menu`                                          |
| `FrSkeleton`              | `VSkeletonLoader`                      | none                                                           | a line of text; a status named Loading; fixed                               |
| `FrSlider`                | `FrFieldGroup` + `VSlider`             | none                                                           | compact, primary, label above; fixed                                        |
| `FrSnackbarQueue`         | `VSnackbarQueue`                       | `text`, `header`, `actions`, `item`, given the message         | `rounded="lg"`, `closable`                                                  |
| `FrSpacer`                | `VSpacer`                              | none                                                           | none                                                                        |
| `FrSurface`               | `VSheet`                               | default, the content                                           | `rounded="lg"`, 24px padding, 12px from the last surface; fixed             |
| `FrStamp`                 | a `<span>`, over an `FrImage`          | default, the words                                             | danger, tilted 8deg, 72px words shrinking on a phone; fixed                 |
| `FrSteps`                 | a list `<div>` of step buttons         | none                                                           | in a row, centred; 40px markers, done green, current primary; English words |
| `FrSpinner`               | `VProgressCircular`                    | none                                                           | spinning, primary, 32px with a 4px ring; named Loading; fixed               |
| `FrSidebar`               | a wrapping flex `<div>`                | `aside`, default, the main content                             | a 240px aside, 12px gap; wraps once the main content is under half the row  |
| `FrSplitter`              | a three-track grid `<div>`             | `first`, `second`, the panes                                   | half each, from 10% to 90%; a 12px handle; fills what holds it              |
| `FrStack`                 | a flex column `<div>`                  | default, the children                                          | 12px gap, children stretched to its width                                   |
| `FrTable`                 | `VTable` in a `<div>`                  | `top`, `actions`, `head`, `row`, `loading`, `empty`, `pager-*` | compact; header kept in view under a `height`; bold headings; English pager |
| `FrTabs`                  | `VTabs` in a `<div>`                   | `option`, default, on the panel, given the selected `tab`      | folder tabs on a surface panel, the picked one in primary; 48px, small 36px |
| `FrText`                  | the variant's element, or `RouterLink` | default, the text                                              | `body1`; links primary and underlined                                       |
| `FrTile`                  | `VCard`                                | default, the content                                           | filled, padded 12px, `rounded="lg"`; brightens on hover only when it acts   |
| `FrTileActions`           | a `<span>`                             | default, the buttons                                           | see-through until the tile is hovered or focused; text `FrBtn`s             |
| `FrTextField`             | `FrFieldGroup` + `VTextField`          | `start`, `action`                                              | solo, compact, rounded; label above, or inside                              |
| `FrTimeField`             | `FrTextField` + `VMenu`                | none                                                           | takes typing; a clock button opens the clock                                |
| `FrTextarea`              | `FrFieldGroup` + `VTextarea`           | none                                                           | as `FrTextField`; `rows="3"`                                                |
| `FrThemeMenu`             | `VMenu` + a button                     | none                                                           | the picked theme's icon; System follows the device                          |
| `FrToggleSwitch`          | `VSwitch`                              | `label`                                                        | compact, primary, inset; fixed                                              |
| `FrTooltip`               | `VTooltip` + a `<span>`                | default, what it describes; `content`, in place of `text`      | on top; opens on hover and on focus inside it                               |
| `FrTimeline`              | `VTimeline`                            | `item`, given the item and its index                           | all on one side, from the start; small dots, grey unless `color` says       |
| `FrTree`                  | `VTreeview`                            | none                                                           | `size` unset: standard rows; `activatable`, `mandatory`, `color="primary"`  |

Use them by name, or everywhere once `FeralComponents` is installed:

```vue
<script setup lang="ts">
import { FrCard } from '@feral-auth/vue-components';
</script>

<template>
  <fr-card title="Harvest" subtitle="Tomatoes">
    Three kilos this week.
    <template #actions><fr-btn label="Save" /></template>
  </fr-card>
</template>
```

FrSnackbarQueue's defaults are exported too (`frSnackbarQueueDefaults`), for anything that needs to match them.

- **`FrCard`**: a surface that groups related content: flat and rounded `lg`, its content inset by
  `padding` (`none`, `x-small` 12px, `small` 16px, `medium` 24px, the default, or `large` 32px;
  `none` for a table or a list that runs to the edges). `title` and `subtitle` make its header, or
  the `title` slot in their place; `heading-level` (2-6) makes the title a heading, and
  `title-size="small"` suits a card within a card. `title-end` sits just after the title, such as a
  status chip, and `header-end` at the far end, such as a star or a menu. The header, the body (the
  default slot) and the actions share the inset, so their edges line up. `actions` lines its content
  up at the end and `actions-start` at the start; the `FrBtn`s in either are text buttons, primary
  unless they say otherwise: give a destructive one `color="danger"`. Its look takes the same flags
  as `FrSurface`'s: `color` (a tone or a hue) sets the background, `tonal` makes it a pale tint of
  `color` with its text in the colour, `transparent` takes the background off, `bordered` adds a
  border, `raised` a shadow and `floating` a deep one. `variant` (`tonal`, or `outlined` for
  `transparent` with `bordered`) still works, but is deprecated. `selectable` makes it a button that
  can be picked (Enter and Space press it), its border primary on hover and while `selected`, which
  screen readers hear as pressed; a card with an `@click` is a button too. `accent` draws a 4px
  stripe down its start edge in a tone or a hue. `fill` stretches its content to its height,
  scrolling within it when the card is held to one; `width` holds it at a width, narrower when there
  is less room; `sticky` (or a number of pixels from the top) keeps it in view as the page scrolls.
  The title and subtitle end in an ellipsis; `wrap-title` lets them wrap onto more lines instead,
  such as a long title on a phone.
  Cards one after another are 12px apart, except in a flex container, `FrStack`, `FrInline` or
  `FrGrid`, which space their own children. Its look is fixed: a caller's `rounded` or `elevation`
  is ignored.
- **`FrAlert`**: a message in a tinted, rounded box. `color` is `success`, `info` (the default),
  `warning` or `danger`, which sets its colour and icon (`type` still works, but is
  deprecated); `icon` replaces the icon. `title` and
  `text` give its content, or the `title` slot and the default slot; `action` sits beside the
  message on the right, before the close button, for a Retry button, say. `closable` adds a close
  button that hides the alert (`v-model`, `true` by default) and emits `close`. `live` (on by
  default) has screen readers read it out as it appears; turn it off for a note that is part of
  the page from the start. `size="small"` makes it compact. Its look is fixed: a caller's
  `variant`, `density` or `rounded` is ignored.
- **`FrAppFrame`**: the frame for the pages shown to someone not logged in, such as the login
  page or a page not found. It renders its own `v-app`, so it goes at the root of the app, in
  place of one, beside `FrAppShell`. It has `FrAppShell`'s bar (the page's colour, 72px tall, a
  shadow once the page scrolls) with the Feral logo and `title` over an optional `subtitle`, as in
  `FrAppShell`'s drawer. The `toolbar` slot sits at the bar's end. The default slot is the view,
  padded as in `FrAppShell`: none at the sides on a phone (below 600px), 32px from 600px up, and
  32px below. A skip link leads to it. It shows the app's toasts (`useToast`). Give it
  `storage-prefix` for the theme menu: it applies the theme stored as `<storage-prefix>.theme`
  and keeps the one the user picks there. Give `FrAppShell`'s prefix, so both frames show the
  same theme. Without it, the bar has no theme menu and the frame changes no theme. The window
  keeps its title.

  ```vue
  <fr-app-shell
    v-if="loggedInPage"
    title="Feral"
    subtitle="Authentication"
    storage-prefix="feral-authentication"
    ...
  >
    <router-view />
  </fr-app-shell>
  <fr-app-frame
    v-else
    title="Feral"
    subtitle="Authentication"
    storage-prefix="feral-authentication"
  >
    <router-view />
  </fr-app-frame>
  ```

- **`FrAppLogo`**: the Feral logo, a rooster drawn in one filled path, `size` pixels square (18
  unless set), black on a light theme and white on a dark one. It is decorative and hidden from
  screen readers, since it sits beside the app's name or in a button that names itself.
  `FrAppShell`'s drawer and `FrAppFrame`'s bar show it already.

- **`FrAppNavigationDrawer`**: the app's main navigation. `FrAppShell` holds one already: use it
  alone only in a frame of your own. The logo, `title` and `subtitle` sit over the links of
  `sections`, each a group under a `label` that collapses it (`collapsed-sections` lists the
  collapsed labels). An item is `{ value, title, subtitle?, icon?, to?, href? }`: `to` routes,
  `href` opens a new tab, and an item with neither reports its `value` through
  `update:active-view`. `active-view` marks the current item. On a wide screen the drawer is
  always there and collapses to a 64px rail of icons (`v-model:rail`, unless `collapsible` is
  off). With `mobile` it slides over the page while `open` (`v-model:open`), and closes on a pick,
  on Escape or on a click outside it. The `footer` slot sits at its foot, told whether it is a
  rail.

- **`FrAppSettingsMenu`**: a cog button that opens a menu of the default slot's rows, usually
  `FrListItem`s. It stays open on a click inside, so a row can open a dialog or toggle a setting
  in place. `FrAppShell` shows one when its `settings` slot is given: use it alone only in a
  toolbar of your own.

- **`FrAppShell`**: the frame of a signed-in app. It renders its own `v-app`, so it goes at the
  root of the app (`FrAppFrame` frames the pages before sign-in). It holds an
  `FrAppNavigationDrawer` of `sections` under `title` and `subtitle`, a toolbar with the theme
  menu, the default slot as the view, an optional `footer` (after the content, or at the foot of
  the window with `pinned-footer`), the app's toasts (`useToast`) and an `FrCommandPalette` on
  Ctrl+K. The palette searches the links, the app's `commands` (a pick is reported through
  `command`) and the `search-sources`. `active-view` (`v-model:active-view`) is the `value` of the
  view shown, and a link without `to` or `href` sets it. The window is titled after the view
  (`view-title` in place of its link's title), and the view takes focus at its h1 when it
  changes. Given `search` (`v-model:search`), the toolbar holds a search box for the view to
  filter by, and `/` focuses it; left out, the toolbar has a button that opens the palette. The
  drawer's rail, its collapsed sections, the theme and the `/` shortcut are kept in localStorage
  under `storage-prefix`. `rail-locked` keeps the drawer a rail, `fixed-drawer` never makes it one,
  and `default-rail` starts it as one. Its other slots: `toolbar-start`, `toolbar-center`,
  `toolbar-actions` (before the theme menu), `toolbar` (at the end), `settings` (the rows of an
  `FrAppSettingsMenu`, shown only when given) and `drawer-footer`.

- **`FrAppUserMenu`**: the signed-in user as an avatar of their initials, for the toolbar (in
  `FrAppShell`'s `toolbar` slot). It opens below, headed by `name` and `detail` (such as their
  role), over the default slot's rows, usually `FrListItem`s: Profile, Sign out.

- **`FrAutocomplete`**: a field that narrows its `options` as you type, with its label above
  it as `FrTextField`'s, and the same label, `required`, `rules`, `error`, `invalid`, `hint`,
  `size`, `width` and `id` props. It reads options as `FrSelect` does. `option-group` heads its
  options in sections, each shown only while one of its options matches; `filter` replaces the
  matching, given the typed text and your option; `allow-custom` keeps typed text that matches no
  option. For options fetched as the viewer goes, it emits `search` with the typed text, and with
  `has-more` shows a spinner at the end of the menu that emits `load-more` once seen. The
  `option` slot gets your own option (typed from `options`).

  ```vue
  <fr-autocomplete
    v-model="plantId"
    :options="plants"
    option-label="friendlyName"
    option-value="plantId"
    option-group="family"
    label="Plant"
  />
  ```

- **`FrAvatar`**: a circle holding a picture (`image`, with an `alt` that is empty unless you
  describe it, so a picture beside a name is not read out twice), an `icon` (sized by
  `icon-size`), short `text` such as initials, or the default slot, in that order. `color` takes a
  tone or a hue, and its content takes the matching contrasting colour; `neutral` is a soft grey
  fill. `size` is pixels or a named size (`x-small` to `x-large`), and `square` rounds its corners
  instead (`rounded="lg"`). For a badge, wrap it in an `FrBadge`.

- **`FrBackToTop`**: a floating `FrFab` (an arrow up, named "Back to top" unless you give a
  `label`) that scrolls a long page back to its top. It shows once the window has scrolled past
  `threshold` pixels (400 by default). It scrolls smoothly unless the viewer prefers reduced
  motion, then moves focus to the page's `<main>`, so the next Tab starts from the top. Other
  attributes, such as `location` or `id`, reach the button.

- **`FrBadge`**: a count or a dot on the corner of what it wraps (its default slot: an icon, an
  `FrAvatar`, a button), or inline beside text when it wraps nothing. A `content` of 0, `null` or
  `''` hides it unless it is a `dot`, and `hidden` hides it whatever its content. Counts above
  `max` show as `99+`. `color` is a tone or a hue, `danger` by default. `pulse` makes it pulse
  gently, unless the viewer prefers reduced motion. Screen readers read its content, or `label`
  in its place, such as "3 unread".

- **`FrBreadcrumbs`**: the trail to the current page, as a `<nav>` landmark named "Breadcrumb".
  Each of `items` is `{ title, to }` (a route location), `{ title, href }` or `{ title }`, and
  `disabled` stops one being a link. The last item is the current page (`aria-current="page"`),
  and the others match their route exactly, so a crumb is never mistaken for the page. It is
  compact and in the body type, with chevrons between the items, starts flush with the content
  beneath it, and stays on one line: in a toolbar it shrinks to the space it is given, and a trail
  too long for it is cut off at the edge.

- **`FrBtn`**: a button in the feral look: primary, filled and raised, rounded `lg`. `label` is
  its text, or the default slot in its place. `color` is `primary` (the default), `neutral`,
  `success`, `info`, `warning`, `danger` or `contrast` (for a button on a coloured surface);
  `variant` is `filled`, `tonal` or `text`; `flat` takes the shadow off a filled button; `size` is
  `x-small`, `small` or `large`. `icon` sits before the label, or after it with
  `icon-position="end"`; an icon with no label makes an icon button, which needs an `aria-label`
  (it warns while developing). `full-width` fills its row; `align="start"` lines its content up at
  the start and ends long text in an ellipsis; `wrap` lets long text wrap onto more lines instead,
  at either alignment, the button growing taller; `field-height` makes it exactly as tall as a
  labelled field beside it. `badge` puts a count (or, `true`, a dot) on its corner through
  `FrBadge`, with `badge-max`, `badge-color` (`danger` by default) and `badge-label`. `loading`,
  `disabled`, `href`, `target`, `to` and `type` do what they say; `type` is bound only when set, so
  a button in a form is not a submit button. In an `FrCard`'s or `FrDialog`'s actions it is a text
  button unless it sets `variant`. Its look is fixed: a caller's `rounded` or `density` is ignored.

- **`FrButtonGroup`**: related `FrBtn`s joined into one bar, such as a session's Reset, Disconnect
  and Suspend. `label` (required) names the group for screen readers. The buttons are divided, the
  group's corners round its ends, and each button keeps its own `color` and `variant` but loses
  its shadow. It is as tall as a lone `FrBtn` beside it, or a large one with `size="large"`;
  `full-width` fills its row, sharing it evenly between the buttons.

- **`FrChartFrame`**: holds a chart that fills its parent, such as Chart.js with
  `maintainAspectRatio: false`, at a fixed `height` (pixels, required) and the full width of what
  holds it. `label` makes it an image named by that text, such as "Latency over the last hour,
  p99 under 2ms", for those who cannot see the chart; the `summary` slot holds the figures behind
  it, such as a small table, which only screen readers get, read after the label.

- **`FrCheckbox`**: a compact, primary checkbox. `v-model` is a boolean, or an array that
  `value` is added to when ticked and taken out of when not. `label` names it, or the `label`
  slot (a link, say), which still sits in the checkbox's own `<label>`, so clicking it still
  toggles. `description` is a line of help under it. `required` says "This field is required"
  once it is left unticked and makes an enclosing form invalid; `error` shows a message in its
  place and `invalid` marks it invalid without one. `indeterminate`, `id` (on the input),
  `disabled` and `readonly` work as on VCheckbox. Its look is fixed: a caller's `density` or
  `color` is ignored.

- **`FrCheckboxGroup`**: a labelled row of `FrCheckbox`es, one per option, wrapping when they don't
  fit. `v-model` is the array of the ticked options' values. `options` are plain values, each its
  own label, or objects whose label and value are read from `option-label` and `option-value`
  (`label` and `value` unless set). `label`, `description`, `required` (an asterisk only: it
  checks nothing), `label-icon` and `label-icon-color` are `FrFieldGroup`'s. `id-prefix` gives
  each checkbox an id of the prefix and its option's value. `empty-text` shows when there are no
  options, and `disabled` disables every checkbox. The `append` slot sits after the checkboxes in
  the same row, such as a Select all link.

- **`FrChip`**: a small, tinted label. `label` is its text, or the default slot in its place.
  `color` is a tone (`primary`, `success`, `info`, `warning`, `danger`, `neutral`) or a hue (`red`
  ... `grey`); none is neutral. `variant` is `tonal` (the default), `filled` or `text`, and `size`
  is `tag` (16px tall, for a label such as an HTTP method beside a name), `x-small`, `small` or
  `large`. `square` squares its corners, `icon` sits before the text, and `href` (with `target`)
  makes it a link. `removable` adds a close button, named "Remove" and the label, that emits
  `remove`: the chip stays until the host drops it, and focus moves on to the next chip. With an
  `@click` it is announced as a button. Its look is fixed: a caller's `variant` or `rounded` is
  ignored. On a tonal or text chip, a hue is blended with the theme's text colour, darker in a
  light theme and lighter in a dark one, so pale hues such as amber read on a light page.

- **`FrChipGroup`**: a row of small filter chips, one per option, to pick one (`v-model`) or
  several (`multiple`). `options` are plain values, or objects read through `option-label` and
  `option-value` (`label` and `value` by default), `option-color` (a tone or a hue, picked or
  not) and `option-icon`, each a key or a function. One chip is always picked unless `clearable`.
  `wrap` wraps the row instead of scrolling it, `emphasize-selected` fills the picked chips
  (primary, or the option's colour), `size` is `x-small`, `small` (the default) or `large`, and
  `id-prefix` gives each chip an id: the prefix and its value. Each chip tells assistive
  technology whether it is pressed; name the group with `aria-label`. The `option` slot gets
  `{ option, index }`, with the option typed by `options`. For clickable chips that pick nothing,
  put `FrChip`s in an `FrInline`.

  ```vue
  <fr-chip-group
    v-model="stage"
    :options="stages"
    option-label="name"
    option-value="id"
    option-color="color"
    aria-label="Stage"
    clearable
  />
  ```

- **`FrCodeBlock`**: a `<pre>` whose default slot is the code, shown exactly as written, in a
  fixed-width font on a tinted, bordered panel, padded 16px with 8px corners. Long lines wrap;
  past `max-height` (pixels or a CSS length) it scrolls. `label` names it for screen readers and
  puts it in the tab order, so a long one can be scrolled by keyboard. `copyable` adds a button in
  its top corner that copies the text, showing (and announcing) whether it worked, as
  `FrCopyField`'s does. Its look is CSS in Vuetify's components layer, so a caller's utility class
  (`pa-2`, `rounded-0`) or `style` wins.

  ```vue
  <fr-code-block>npm install @feral-auth/vue-components</fr-code-block>
  ```

- **`FrCommandPalette`**: a search in a dialog at the top of the page, over `items` (each
  `{ value, title, description?, icon?, section? }`, grouped by `section`) and `sources`, which
  give results as the user types, such as a server's records. Every typed word must match an
  item's title, description or section. Up and Down move the highlight, Enter picks it and Escape
  closes. A pick is reported through `select` and closes the palette (`v-model:open`), and focus
  goes back to what opened it. A source is `{ section, suggest?, search?, select? }`: `suggest`
  gives what shows while nothing is typed, `search` what matches the words, and `select` handles
  a pick of one of its results. `FrAppShell` has one on Ctrl+K already.

- **`FrCopyField`**: `text` and a small button that copies it. The button shows on hover on a
  device that can hover, and always on a touch screen. `show-button="always"` keeps it in view
  everywhere, for a value the user is there to copy. `truncate` shortens the text to its first
  `start-length` (6) and last `end-length` (4) characters, and `tooltip` then shows the whole text
  on hover. A screen reader hears the whole text, and hears whether the copy worked.

- **`FrContainer`**: holds a page's content, full width unless `:fluid="false"` stops it at
  Vuetify's width for the screen (1000px from 1145px). `max-width` (pixels or any CSS length)
  centres the content at no wider than that, such as a form. `fill-height` makes it at least as
  tall as the window below the app bar, its content centred down it. `FrPage` holds one already.

- **`FrDataTable`**: a sortable table of `items` in pages, laid out by its `columns`, each
  `{ key, label, sortable?, width?, align? }` (`sortable` is true unless false; `align` is
  `start`, `center` or `end`). A cell shows the item's value at its column's `key`, or the
  `cell.<key>` slot, given the row's `item` (typed from `items`); a column such as `actions` needs
  no value of its own. `item-value` names the property that tells rows apart (`id` by default).
  `sort-by` (`{ key, order: 'asc' | 'desc' }`) is the column sorted by first; a click (or Enter)
  on a heading sorts by another, and each sortable heading says how it is sorted (`aria-sort`).
  `page-size` is 10 rows a page, or `all`; the pages' footer shows only when the rows don't fit
  on one. `search` shows only the rows with a value containing it, `empty-text` (or the `empty`
  slot) shows when there are none, `loading` draws a bar under the headings, and `label` names
  the table for assistive tech. Above the table, a header bar holds the `title` (a card title's
  type), then the `top` slot (a search field, a filter), then the `actions` slot, on the right. It
  is padded as a card's title is, so the heading lines up with the cells below and with the cards
  around it, and it is built only when one of the three is given. It is compact, its
  headings bold as FrTable's are, and rows highlight under the mouse; `size="large"` spaces them out. Inside an `FrCard`, give the card
  `padding="none"` so the table runs to its edges. A cell of nothing but `FrIconBtn`s, each alone
  or in an `FrTooltip`, keeps them on one line, so a narrow table squeezes the other columns
  instead. VDataTable's other props, such as `show-select` and `@click:row`, still reach it but
  are not typed.

  ```vue
  <fr-data-table
    title="Users"
    :columns="[
      { key: 'username', label: 'Username' },
      { key: 'actions', label: '', sortable: false, align: 'end' },
    ]"
    :items="users"
    item-value="userId"
    :loading="loading"
    label="Users"
  >
    <template #actions><fr-btn label="Add" @click="add" /></template>
    <template #cell.actions="{ item }">
      <fr-icon-btn icon="mdi-pencil" :label="`Edit ${item.username}`" @click="edit(item)" />
    </template>
  </fr-data-table>
  ```

- **`FrDateField`**: a field showing one day in the app's locale (Dec 1, 2026), picked from a
  calendar that opens under it. A click on a day picks it and closes the calendar. Its v-model is
  a YYYY-MM-DD day, or `null`. `min` and `max` bound the calendar. It takes `FrTextField`'s label
  props, `hint`, `persistent-hint`, `required`, `clearable`, `error`, `invalid`, `size` and
  `icon`. Given an `id`, the calendar is `<id>-menu` and its days `<id>-day-<YYYY-MM-DD>`.

  ```vue
  <fr-date-field v-model="sown" label="Sown" min="2026-01-01" clearable />
  ```

- **`FrTimeField`**: a field holding a time of day. It takes typing: `9`, `930`, `9:30`, `9.30`,
  `21 30` and `9:30pm` all work, and the text takes effect on Enter or on leaving the field. The
  clock button at its start, or ArrowDown, opens a clock that picks the hour, then the minutes,
  and closes. Its v-model is a local `HH:mm` on a 24-hour clock, or `null`. `format="ampm"` shows
  `2:30 PM` instead of `14:30`; the model stays `HH:mm`. `min` and `max` (`HH:mm`) bound it, and
  `step` sets the minutes the clock offers (1 unless set; a typed time off the step is kept).
  Text that is no time, or outside `min` and `max`, stays as typed with an error under the field,
  and the model is `null` until it is fixed. It takes `FrTextField`'s label props, `hint`,
  `persistent-hint`, `required`, `clearable`, `error`, `invalid`, `size` and `icon`. Given an
  `id`, the clock button is `<id>-open` and the clock `<id>-menu`, whose `data-view` is `hour` or
  `minute`. Tests can set a time by typing it into the input.

  ```vue
  <fr-time-field v-model="weighedAt" label="Weighed at" :step="5" clearable />
  ```

- **`FrDateRangeField`**: a field showing a range of days in the app's locale, picked from a
  calendar that opens under it. The range says what both days share once: Dec 1 – 5, 2026, or
  Sep 28 – Nov 30, 2026. A `fullDate` format of the app's own, in Vuetify's date options, doesn't
  change it. A range too long for the field ends in an ellipsis, and shows whole in a tooltip and
  above the open calendar. The first click starts the range,
  the second ends it and closes the calendar, and closing it after one click makes that day the
  whole range. Its v-model is `[start, end]` as YYYY-MM-DD days, or `[]`. `presets`
  (`FrDateRangePreset[]`, `{ label, range }`) sit beside the calendar, or above it on narrow
  screens; `min` and `max` bound the calendar and turn off presets outside them. It takes
  `FrTextField`'s label props, `required`, `clearable`, `error`, `invalid`, `size` and `icon`.
  Given an `id`, the calendar is `<id>-menu`, its days `<id>-day-<YYYY-MM-DD>`, the presets
  `<id>-preset-<n>` and a cut-off range above the calendar `<id>-range`.

  ```vue
  <fr-date-range-field v-model="period" label="Report period" :presets="presets" clearable />
  ```

- **`FrDialog`**: a `VDialog` laid out as a card. Its props:
  - `title` and `subtitle` fill the header; `closable` adds a close button there (an `FrBtn`).
  - `v-model` opens and closes it. Without one, the `activator` slot opens it on its own, and the
    close button still closes it.
  - `size` is `small` (420px), `medium` (560px, the default), `large` (800px), `x-large`
    (1140px) or `auto` to fit its content; `max-width` overrides it. `sm`, `md`, `lg` and `xl`
    still work, but are deprecated.
  - `dividers` puts a divider under the header and above the actions.
  - `persistent` and `scrollable` go to the dialog, both off by default; `id` goes on the card.
  - `cancel-text` adds a Cancel button in the danger colour, neutral when the confirm
    button is already `danger`, which closes the dialog and emits `cancel`. `confirm-text` adds a confirm button, last on the right, which emits
    `confirm` and leaves the dialog open for you to close once the work is done. It is primary
    unless `confirm-color`, one of `FrBtn`'s colours, says otherwise (`danger` to delete), and takes `confirm-disabled` and
    `confirm-loading`. Every feral dialog's buttons then look the same.

  Its slots: `activator` (bind its `props` onto your button), the body as the default slot,
  inside the card's text, and `actions`, pushed to the right, before Cancel and the confirm
  button. The `FrBtn`s there are text buttons unless they say otherwise. Other `VDialog` props
  (`fullscreen`, `transition`...) pass through.

  ```vue
  <fr-dialog
    v-model="open"
    title="Edit planting"
    cancel-text="Cancel"
    confirm-text="Save"
    :confirm-disabled="!plantId"
    persistent
    @confirm="save().then(() => (open = false))"
  >
    <template #activator="{ props }"><fr-btn v-bind="props" label="Edit" /></template>
    <fr-autocomplete v-model="plantId" :options="plants" label="Plant" />
    <template #actions><fr-btn label="Reset" @click="reset" /></template>
  </fr-dialog>
  ```

- **`FrConfirmationDialog`**: an `FrDialog` (`size="small"` unless set) that asks one question:
  `title`, an optional `subtitle`, `message` (or the default slot), a Cancel button
  (`cancel-text`) and a confirm button (`confirm-text`, and `confirm-color`: `danger` for a
  delete). It emits `confirm`, or `cancel` when the user closes it any other way: Cancel, the
  close button, Esc or a click outside. It closes on confirm unless `auto-close` is off: then
  close it yourself (`v-model`) once the work is done, with `confirm-loading` on meanwhile, which
  also keeps it open. `confirm-disabled` disables the confirm button. The `activator` slot opens
  it, as `FrDialog`'s does. Given an `id`, its buttons are `<id>-close`, `<id>-cancel` and
  `<id>-confirm`.

- **`FrDivider`**: a thin line between sections, across, or upright with `vertical`. Its default
  slot is a label set in the middle of the line in small, quieter text
  (`<fr-divider>Sowing</fr-divider>`). It keeps Vuetify's look: `inset`, `thickness`, `color`
  and `variant` are not taken. Classes, such as a margin, land on it, or on the div round a
  labelled line.

- **`FrFab`**: a floating action button, fixed in a corner of the window (`location`:
  `bottom-end`, the default, `bottom-start`, `top-end` or `top-start`), 24px clear of the app bar
  and the navigation drawer, whose space it reads from the `v-main` it sits in. `icon` and
  `label` are required: the label names the button for screen readers, and `extended` shows it
  beside the icon. `color` takes a tone or a hue (primary by default). `v-model` shows and hides
  it, scaling in and out. Its id and click handler land on the button.

- **`FrFadeIn`**: Vuetify's fade transition with `appear`, so its content fades in when it first
  renders, not only when it toggles with `v-if`. `:appear="false"`, `mode`, `group` and the rest
  pass through. It renders no element of its own, so it adds no `fr-*` class; that would land on
  your element.

- **`FrColorField`**: a field for a colour, typed as hex (`#rgb` or `#rrggbb`) or picked from
  the swatch at its start, which shows the colour once the text is one and opens a picker
  (`<id>-swatch`, named "Pick {label}"). A picked colour is `#rrggbb` in lower case; text that is
  not a colour says "Enter a color such as #3a7bd5" under the field. Its label, `required`,
  `rules`, `error`, `invalid`, `hint`, `clearable`, `size`, `width` and `id` are as
  `FrTextField`'s.

  ```vue
  <fr-color-field v-model="bed.color" label="Bed colour" required />
  ```

- **`FrFieldDefaultsProvider`**: gives the fields in its slot their defaults. It renders only its
  slot. `label-position="inside"` puts the label inside `FrTextField`, `FrTextarea`, `FrSelect`,
  `FrAutocomplete`, `FrColorField`, `FrFileField`, `FrDateField`, `FrDateRangeField` and
  `FrTimeField`, as
  Vuetify's floating label: in place of the value while the field is empty, and at the top edge
  once it holds one.
  The field stays as tall, the label still names the input, and the label icon and the required
  asterisk go inside with it; the `description` stays above. A field's own `label-position` wins,
  and a nested provider keeps what it does not set. `FrSlider`, `FrSegmentedControl`,
  `FrFileDropZone` and `FrFieldGroup` keep their label above. For the whole app, give
  `FeralComponents` `{ labelPosition: 'inside' }` instead.

  ```vue
  <fr-field-defaults-provider label-position="inside">
    <fr-text-field v-model="name" label="Name" required />
    <fr-select v-model="bed" label="Bed" :options="beds" />
  </fr-field-defaults-provider>
  ```

- **`FrFileDropZone`**: a roomy area to drop files on or click to choose them, for a form where
  adding files is the main thing to do, with its `label` and `description` above it as the other
  fields have. It keeps no files: each pick or drop emits `add` with a `File[]` (the first file
  alone unless `multiple`), for the host to check, keep and list in the default slot, such as
  removable chips; clicking there does not open the picker. `accept` limits what the picker
  offers, but dropped files are not filtered, so check them. `prompt`, `hint` and `icon` fill the
  area; `error` shows under it and marks it invalid; `disabled` turns it off. `id` lands on the
  file input, which a driver can send a file to. It stretches to the height it is given.

  ```vue
  <fr-file-drop-zone label="Photos" accept="image/*" multiple :error="error" @add="keep">
    <fr-chip v-for="p in photos" :key="p.name" :label="p.name" removable @remove="drop(p)" />
  </fr-file-drop-zone>
  ```

- **`FrFileField`**: a field for choosing files, with its label above it as `FrTextField`'s, and
  the same label, `required`, `rules`, `error`, `invalid`, `hint`, `size`, `width` and `id`
  props. `v-model` is the chosen `File` or `null`, or an array with `multiple`, and `rules` get
  the same shape. `accept` limits the types offered. It says "Choose a file" until one is chosen
  (`placeholder` changes that), shows the chosen names on one line ending in an ellipsis, with
  every name on hover, and is clearable unless `:clearable="false"`. `show-size` adds each size.

- **`FrForm`**: a form that never submits the page. Submitting it (Enter in a field, or a button
  with `type="submit"`) checks its fields and emits `submit` with whether they all passed, so a
  handler saves only on `true`. When one fails, focus moves to the first failing field, so its
  message is read out. `v-model` is whether every field passes (`null` while some are
  unchecked). Its ref exposes `validate()`, which resolves to `true` or `false` and focuses the
  first failing field too, `reset()`, which clears the values, and `resetValidation()`, which
  clears only the messages, such as when a dialog opens again. The default slot gets the same
  functions and the form's state (`isValid`, `errors`...). `disabled`, `readonly`, `validate-on`
  and `fast-fail` pass through.

  ```vue
  <fr-form ref="form" v-model="valid" @submit="(valid) => valid && save()">
    <fr-autocomplete v-model="plantId" :options="plants" label="Plant" :rules="[required]" />
    <fr-btn type="submit" label="Save" :disabled="valid === false" />
  </fr-form>
  ```

- **`FrIcon`**: an icon, named by `icon` (`<fr-icon icon="mdi-sprout" />`), sized by the text
  around it and in its colour. `size` is `x-small`, `small`, `large`, `x-large` or pixels; `color` a
  tone, a hue or `contrast` (white, on a coloured surface); `start` and `end` space it from text
  beside it. Without a `label` it is decoration, hidden from assistive tech; with one, such as
  `label="Overdue"`, it is an image named by it, for an icon that tells something the text around
  it does not. An icon that does something is an `FrIconBtn`.

- **`FrIconBtn`**: a button showing only an icon, as an edit or delete in a table's row. `icon`
  and `label` are both required: `label` names the button for screen readers (`Edit Tomato`), since
  the icon says nothing to them. It is an `FrBtn`, so it has the same corners: a text button,
  neutral and small unless `color` (one of `FrBtn`'s) and `size` say otherwise, and `disabled`. A
  real button that Enter and Space press, it passes `to`, `id` and `@click` on to the `FrBtn`.

  ```vue
  <template #item.actions="{ item }">
    <fr-icon-btn icon="mdi-pencil" :label="`Edit ${item.name}`" @click="edit(item)" />
    <fr-icon-btn icon="mdi-delete" :label="`Delete ${item.name}`" @click="remove(item)" />
  </template>
  ```

- **`FrImage`**: a picture from `src`, described by `alt` (both required), shown whole. It fills
  the width it is given, up to `width` (pixels or any CSS length), and shrinks in a narrower
  space, so it never sticks out of a card on a phone. Centre it with `class="mx-auto"`.

  ```vue
  <fr-image :src="logo" alt="Logo" width="500" class="mx-auto" />
  ```

- **`FrImageGallery`**: a grid of photo thumbnails (`images`, each `{ src, caption }`), cropped
  to `aspect-ratio` (1, square) and at least `min-thumb-width` wide (160px). Each thumbnail is a
  button named by its caption, which shows in a tooltip. Picking one opens the photo whole in an
  `FrDialog` (`large`) titled `label`, with the caption under it and "n of m" between Previous and
  Next buttons; the Left and Right arrow keys step too, and both wrap at the ends. Closing hands
  focus back to the thumbnail. `label` (required) also names the grid as a list. It never
  collapses: put it in an `FrAccordionPanel` to hide it.

  ```vue
  <fr-image-gallery
    :images="[{ src: '/coop.jpg', caption: 'The finished coop' }]"
    label="Chickens"
  />
  ```

- **`FrLabelsProvider`**: gives the components in its slot their built-in text, such as for
  another language. It renders only its slot. `labels` holds only the labels to change, in
  groups, such as `{ table: { next: 'Weiter' } }`. A label that holds a value is a function of
  it, such as `chip.remove`, which takes the chip's label. Each label that it does not give keeps
  the outer provider's, or the English one in `frDefaultLabels`. A component's own prop, such as
  `FrBackToTop`'s `label` or `FrTable`'s `pager-labels`, wins over the provider. Put one round
  the app to change the labels everywhere. `FrDialog`'s Close and Cancel come from Vuetify's
  locale, as before. `useFrLabels()` gives a component of yours the same labels.

  ```vue
  <fr-labels-provider :labels="{ loading: 'Wird geladen', table: { next: 'Weiter' } }">
    <router-view />
  </fr-labels-provider>
  ```

- **`FrList`**: a compact list. Write its rows in the default slot: `FrListItem`, with
  `FrListHeader` and `FrDivider` between groups. `padding="none"` drops the space above the first
  row and below the last, so the rows run to the edges, such as in an `FrCard` with
  `padding="none"`. `nav` rounds the rows and insets them from the sides, as in a navigation
  drawer or a menu. It no longer builds rows from `items`. VList's other props, such as `lines`
  and `v-model:selected`, still reach it but are not typed.

  ```vue
  <fr-list lines="two">
    <fr-list-item v-for="plant in plants" :key="plant.plantId" :title="plant.name">
      <template #append>
        <fr-chip size="small" :label="`${plant.plantings} planted`" />
      </template>
    </fr-list-item>
  </fr-list>
  ```

- **`FrListHeader`**: a heading between an `FrList`'s rows. Its text is its default slot or its
  `title`; the slot wins. `heading-level` (2 to 6) makes it a real heading (`<h3>`...), for groups
  a screen reader user jumps between; without it, it is a `<div>`. VListSubheader's other props,
  such as `sticky`, still reach it but are not typed.

  ```vue
  <fr-list>
    <fr-list-header>Herbs</fr-list-header>
    <fr-list-item title="Basil" />
  </fr-list>
  ```

- **`FrListItem`**: one compact row of an `FrList`, from `title` and `subtitle`, or their slots.
  `icon` puts an icon at the start and `detail` short, quieter text at the end, such as a count; the
  `prepend` and `append` slots take their places (an `FrAvatar`, `FrBtn`s). The default slot goes
  under the title. The slots get the row's state (`isActive`, `isSelected`...). `active` marks the
  current row (`aria-current`), `href` and `to` make it a link (`target="_blank"` opens a new tab,
  with `rel="noopener noreferrer"`), and `@click` makes it clickable. `highlighted` tints it with a
  primary edge at the start, such as an unread notification; `false` keeps the edge's space, so it
  lines up with highlighted rows. `dimmed` makes it recede, and `padding` sets the space round its
  content: `none`, or `x-small` (12px). `small` (12px), `medium` (16px) and `large` (24px) keep
  their sizes until 2.0, which moves them onto the shared scale. VListItem's other props, such as
  `value` and `rounded`, still reach it but are not typed.

  ```vue
  <fr-list lines="two">
    <fr-list-item v-for="item in schedules" :key="item.id" :title="item.name">
      <template #subtitle>{{ item.description }}</template>
      <template #append>
        <fr-btn icon="mdi-delete" variant="text" size="small" @click="remove(item)" />
      </template>
    </fr-list-item>
  </fr-list>
  ```

- **`FrMenu`**: a menu that opens from what you put in its `activator` slot (bind the slot's
  `props` onto it, as with `FrDialog`). Give it `items` and it shows them as a nav `FrList`, each
  `{ value, label, icon?, detail?, disabled? }`, or `{ divider: true }` for a line between groups,
  and emits `select` with the value chosen. `selected` marks the current item, `id-prefix` gives
  each item the id `<prefix><value>`, and `width` sets the list's least width. Or put any content
  in its default slot, such as an `FrCard`: it gets `isActive` as a ref, so a button inside can
  close the menu with `isActive.value = false`. It opens below its activator, aligned to its start
  (`location`: `bottom`, `bottom-start`, `bottom-end`, `top`, `top-start`, `top-end`, `left` or
  `right`), and closes when its content is clicked, unless `keep-open`. `position` (`{ x, y }`,
  pixels from the window's top left) opens it at a point instead, such as where the viewer
  right-clicked; open it there with `v-model`. VMenu's other props, such as `open-on-hover` and
  `offset`, still reach it but are not typed.

  ```vue
  <fr-menu :items="actions" @select="run">
    <template #activator="{ props }">
      <fr-icon-btn v-bind="props" icon="mdi-dots-vertical" label="Actions" />
    </template>
  </fr-menu>

  <fr-menu v-model="plotMenu" :position="clickedAt" :items="plotActions" @select="choose" />
  ```

- **`FrOverlay`**: holds its default slot over the whole window, such as a stamp or a mascot in a
  corner of a wallboard, while clicks pass through it to the page beneath. `location` centres it
  (the default) or puts it in a corner: `top-start`, `top-end`, `bottom-start` or `bottom-end`.
  `backdrop` shades the page a little (`dimmed` still works, but is deprecated); `clear-of-shell` keeps it to the page, clear of the app
  shell's bar, drawer and pinned footer (outside an app layout it covers the window); and
  `fade-on-hover` fades it out while the pointer is over its content, so it never hides what
  lies beneath for long. It sits above the app shell and below dialogs, menus and snackbars. Its
  CSS is in Vuetify's components layer, so a caller's utility classes (`pa-6`) win.

  ```vue
  <fr-overlay v-if="harvested" location="bottom-end" clear-of-shell fade-on-hover>
    <fr-card raised padding="small" class="ma-6">Harvest done</fr-card>
  </fr-overlay>
  ```

- **`FrPageTitle`**: a page's title, bold and scaled with the window (`clamp(1.25rem, 2vw, 2rem)`),
  never too small on a phone or too big on a wide screen. It is an `h1` unless `tag` says
  otherwise, with its margin reset. The `actions` slot sits on the right, and wraps below the title
  when there isn't room. A `subtitle` (prop or slot) shows as one quieter line under the title,
  such as a plant's category; the actions sit beside the title and subtitle together. `FrPage`
  puts one at the top of a page for you.

- **`FrPage`**: a whole page: a fluid `FrContainer`, then an `FrPageTitle` given a `title` (with the
  `actions` slot beside it, and its `subtitle` prop or slot under it), then the default slot
  across the full width, 24px below the title.
  FrContainer's props (`max-width`, `:fluid="false"`, `fill-height`) go to the container. On a phone (below
  600px) neither the page nor `FrAppShell` leaves space at the sides: cards run to the edges of
  the window, and the title is inset 24px, in line with their content. Keep text in cards there.

  ```vue
  <fr-page title="Manage Plants">
    <template #actions><fr-btn label="Add" @click="add" /></template>
    <fr-card padding="none"><fr-data-table :columns="columns" :items="plants" /></fr-card>
  </fr-page>
  ```

- **`FrProgressBar`**: how far along something is, a bar filled to `value` (0 to 100), or
  moving with `indeterminate`. It is `primary`, 4px tall and rounded; `color` takes a tone, a hue
  or `contrast` (the text's colour, for a bar on a coloured surface), and `height` pixels.
  `pinned` lays it square along the `top` or `bottom` edge of its nearest positioned container.
  `label` names it for assistive technology. The default slot shows text over the bar on a pill
  of the page's surface; give it a `height` to fit. `segments` shows parts of one whole side by
  side instead, such as the phases of a run, each `{ value, color?, label? }` as wide as its
  share; the label shows on hover, and the bar is named by the labels and shares unless `label`
  is given.

  ```vue
  <fr-progress-bar
    :value="25"
    color="success"
    height="20"
    label="Harvest"
  >12 of 48</fr-progress-bar>
  <fr-progress-bar
    :segments="[
      { value: 42, color: 'success', label: 'Build' },
      { value: 18, label: 'Test' },
    ]"
  />
  ```

- **`FrProse`**: written instructions in plain markup, spaced and indented like a document, so
  the page writes the words without classes: `h1` to `h4` (1.5rem down to 1rem), `p`, `ul` and
  `ol` with their bullets and numbers, `a` (primary, underlined), `code`, `kbd` and `pre` in a
  monospace font on a tint, `blockquote`, `strong`, `table` and `img` (shrunk to the column).
  `variant` is the body text's size: `body2` (14px) unset, or `body1` (16px). `html` shows markup
  in place of the slot, such as markdown rendered to HTML; it is shown as given, so it must be
  trusted.

  ```vue
  <fr-prose>
    <h2>Sowing beans</h2>
    <p>Sow after the last frost.</p>
    <ol><li>Dig a trench.</li><li>Run <code>sow</code>.</li></ol>
  </fr-prose>
  <fr-prose variant="body1" :html="renderedMarkdown" />
  ```

- **`FrRow`**: holds `FrCol`s, 12px apart across the row and down it, and 12px below the row
  before it. `spacing="none"` puts them edge to edge. `align` lines them up across the row
  (`start`, `center`, `end`, `baseline`, `stretch`) and `justify` spreads them along it
  (`start`, `center`, `end`, `space-between`, `space-around`, `space-evenly`), rendered as
  Vuetify's utility classes. For alignment at a breakpoint, use the classes (`align-md-center`).

  With `FrContainer` around them, they lay out a page. `FrContainer` is fluid by default, so the
  page fills the width at every breakpoint rather than stopping at Vuetify 4's cap (1000px from
  1145px); `:fluid="false"` brings the cap back, and `max-width` centres it at no wider than
  that. `fill-height` makes it at least as tall as the window below the app bar, its content
  centred down it, such as a sign-in form:

  ```vue
  <fr-container>
    <fr-row align="center" justify="space-between">
      <fr-col cols="12" md="6">Left</fr-col>
      <fr-col cols="12" md="6">Right</fr-col>
    </fr-row>
  </fr-container>

  <fr-container fill-height :max-width="420">
    <fr-card title="Sign in">...</fr-card>
  </fr-container>
  ```

- **`FrCol`**: a column of an `FrRow`. `cols`, `sm`, `md`, `lg` and `xl` say how many of the
  row's 12 columns it spans from that screen size up (600, 840, 1145 and 1545px): 1 to 12,
  `'auto'` to fit its content, or a bare attribute (`md`) to share the row equally from there.
  Unset, columns share the row equally. To reorder columns, use Vuetify's classes
  (`order-md-first`).

- **`FrScrollArea`**: scrolls its content within it: across when it is wider, such as a chart
  drawn at a fixed width, and down past `max-height`, or past `height` when it should be that
  tall whatever it holds, such as a conversation above its question field. Both take pixels or
  any CSS length, such as `70vh`. `label` names it as a region and puts it in the tab order, so a
  keyboard can reach it and scroll it.

  ```vue
  <fr-scroll-area max-height="75vh" label="Day timeline">
    <timeline-entry v-for="item in items" :key="item.id" :item="item" />
  </fr-scroll-area>
  ```

- **`FrSegmentedControl`**: a few options side by side in one bordered, divided bar, the picked
  one filled `primary`, such as a chart's Day, Week and Month. Its label sits above it, as
  `FrTextField`'s, with the same `label`, `description`, `label-icon`, `label-icon-color`,
  `label-size` and `width` props, and names the bar as a group. One option is always picked
  unless `clearable`; `multiple` picks several, modelling an array. Options are plain values, or
  objects read through `option-label`, `option-value` and `option-disabled`, each a key or a
  function, and `id-prefix` gives each button an id. Each button says whether it is picked with
  `aria-pressed`. It is as tall as an `FrBtn` (36px), or `size="small"` (28px) or `large`
  (44px); `field-height` makes it as tall as the labelled fields beside it in a row. The `option`
  slot fills a button, given your own option, and the option's label still names it.

  ```vue
  <fr-segmented-control
    v-model="range"
    :options="ranges"
    option-label="title"
    option-value="key"
    label="Range"
  />
  ```

- **`FrSelect`**: a field that picks from a menu of `options`, with its label above it as
  `FrTextField`'s, and the same label, `required`, `rules`, `error`, `invalid`, `hint`, `icon`,
  `size`, `width` and `id` props. Options are plain values, or objects read through
  `option-label` and `option-value`. `option-label`, `option-description` (a line under each
  label) and `option-disabled` each take a key or a function of the option. `return-object`
  models the whole option, and `multiple`, `chips` and `removable-chips` pick several.
  `empty-text` replaces Vuetify's message when there are no options. The `option` slot fills an
  option's row and `selection` shows a chosen option in the field; both get your own option
  (typed from `options`). Its menu is `<id>-menu`, labelled by the label above the field.

  ```vue
  <fr-select
    v-model="roleId"
    :options="roles"
    :option-label="(role) => `${role.scope}/${role.title}`"
    option-value="roleId"
    label="Role"
    required
  />
  ```

- **`FrSkeleton`**: grey shapes standing in for content still loading. `variant` is the shape:
  `text` (a line, the default), `heading`, `paragraph`, `list` (a row) or `article` (a heading
  and a paragraph), and `rows` stacks that many. `width` is the widest it grows, as `FrImage`'s;
  it fills the row unset. It is announced as a status named by `label` ("Loading" unset). Show it
  in place of the content with `v-if`: it has no slot.

  ```vue
  <recipe-details v-if="recipe" :recipe="recipe" />
  <fr-skeleton v-else variant="article" width="600" class="mx-auto" />
  ```

- **`FrSlider`**: picks a number between `min` and `max` (0 and 100 unset) in `step`s, by
  dragging or with the arrow keys. Its label sits above it, as `FrTextField`'s, with the same
  `label`, `description`, `label-icon`, `label-icon-color`, `label-size`, `width` and `id`
  props, and the thumb is named by it. It reports the value through `v-model` as it moves, and
  with `end` once let go, such as to save it. `ticks` marks values along the track: an array of
  values, or an object of value to label, whose labels show under the track and are read out for
  the value. Compact and `primary`; `color` takes a tone or hue.

  ```vue
  <fr-slider v-model="spacing" label="Spacing" :min="10" :max="90" :step="5" @end="save" />
  <fr-slider
    v-model="size"
    label="Bed size"
    :min="1"
    :max="3"
    :ticks="{ 1: 'Small', 2: 'Medium', 3: 'Large' }"
  />
  ```

- **`FrSpacer`**: an empty element that grows to fill the free space in a flex row, pushing what
  follows it to the far end. It sets no defaults and holds nothing; `tag` passes through.

  ```vue
  <fr-inline>
    <fr-btn label="Back" />
    <fr-spacer />
    <fr-btn color="primary" label="Save" />
  </fr-inline>
  ```

- **`FrSpinner`**: shows that something is loading: a spinning ring, `primary` unless `color`
  says otherwise (a tone, a hue, or `contrast` on a coloured surface, which takes the text's
  colour). `size` is in pixels, or `small` (24), `large` (48) or `x-large` (64); 32 unset.
  `thin` draws a 2px ring rather than 4px, for a small spinner inside a field or a button.
  `label` names it for assistive technology: Loading, unset. It always spins: for progress
  towards an end, use `FrProgressBar`. Its look is fixed: a caller's `width` or `indeterminate`
  is ignored.

  ```vue
  <fr-spinner v-if="!plant" size="100" label="Loading plant" />
  <fr-spinner :size="20" thin color="contrast" />
  ```

- **`FrTable`**: a plain HTML table styled to the theme, compact unless `size="large"`, its
  headings bold. Write its `<thead>` and `<tbody>` in the default slot, or give it `items`, each
  shown by the `row` slot as a whole `<tr>` under the `head` slot's heading cells (`item-value`,
  `id` unset, tells them apart). With `items`, `loading` shows skeleton rows until the first
  arrive, and `empty-text` or the `empty` slot shows when there are none. `label` names the table
  for assistive tech. `height` is the tallest it grows, its heading row kept in view.
  `clickable-rows` puts each row in the tab order, opened by Enter or Space. `paged` adds First,
  Previous, Next and Last buttons below, driven by `has-next` and `has-previous` (ids
  `paginated-table`, `page-rows-tbody` and `<pager-id>-next-page`...), and `page-sizes` a picker
  for `v-model:page-size`. The `title`, `top` and `actions` share a padded header bar, as on
  `FrDataTable`, and a cell of nothing but `FrIconBtn`s keeps them on one line, as there. Cells
  take `shrink` and `data-align="end"` or `"center"`; rows take
  `aria-selected`, `aria-disabled`, `data-details`, `data-tone` (`primary` ... `danger`, with
  `data-tone-level` 2–4 and `data-tone-filled`) and `data-depth` (0–100 in steps of 2, with
  `data-depth-from="end"`). For a share that is not a step of 2, keep `data-depth` and set
  `--fr-depth` in the row's style, such as `style="--fr-depth: 37%"`. For a table sorted and
  paged in the browser, use `FrDataTable`.

  ```vue
  <fr-table
    :items="plantings"
    item-value="plantingId"
    label="Plantings"
    :loading="loading"
    clickable-rows
    paged
    :has-next="hasNext"
    :has-previous="hasPrevious"
    @next="loadNext"
    @previous="loadPrevious"
  >
    <template #head><th>Plant</th><th data-align="end">Kilos</th></template>
    <template #row="{ item }">
      <tr @click="open(item)"><td>{{ item.plant }}</td><td data-align="end">{{ item.kilos }}</td></tr>
    </template>
  </fr-table>
  ```

- **`FrTabs`**: a row of folder tabs to pick one of, the selected one in the surface colour
  with primary text and a primary bar along its top, joined to a panel that holds the default
  slot, given the selected value as `tab`, so show each tab's content with `v-if` there. Without a default slot there is no panel. Options are plain
  values, or objects read through `option-label` (default `label`), `option-value` (default
  `value`), `option-disabled` and `option-closable`, each a key or a function. A closable tab has
  a close button, and Delete closes it from the keyboard: the tabs emit `close` with its value
  and leave removing it to the caller. `v-model` holds the selected value; with none, the first
  tab is selected. `label` names the tabs for assistive technology, `id-prefix` gives each tab an
  id (its value after the prefix), `close-label` (default Close) names the close buttons,
  `size="small"` makes the tabs and panel smaller, and `fill` makes it as tall as what holds it,
  the panel taking what the tabs leave. The `option` slot draws a tab's content in place of its
  label. `class` and `style` land on the div around it all; `align-tabs`, `grow`, `fixed-tabs`,
  `show-arrows` and `center-active` go on to the tabs. Tabs that don't fit scroll sideways.

  ```vue
  <fr-tabs v-model="tab" :options="[{ label: 'To Start', value: 'planning' }, 'History']">
    <template #default="{ tab }">
      <planning-table v-if="tab === 'planning'" :items="toStart" />
      <history-list v-else :history="history" />
    </template>
  </fr-tabs>
  ```

- **`FrTextField`**: a one-line field with its `label` above it (through `FrFieldGroup`), and an
  optional `description`, `label-icon` and `label-icon-color` there too. It is solo, rounded and
  compact; `size="large"` makes it comfortable, and `size="small"` (or `label-size="small"`) makes
  the label small. `required` says "This field is required" under it once it is left empty, and
  `rules` (`FrFieldRule[]`) run after that. `error` shows a message and `invalid` marks it without
  one. `hint`, `prefix`, `suffix`, `icon` and `end-icon` (which emits `end-icon-click`) sit
  around the value; the `start` slot takes the icon's place, and the `action` slot holds a button
  beside it. `width` holds it at a width.
  Given an `id`, the input takes it and `<id>-box` wraps the field. Class and style go on the
  labelled group; other attributes, such as `counter`, go on to VTextField.
  `label-position="inside"` puts the label inside the field instead, floating to its top edge
  once it holds a value; unset, it follows `FrFieldDefaultsProvider` or the plugin's
  `labelPosition`, else `above`. `FrTextarea`, `FrSelect`, `FrAutocomplete`, `FrColorField`,
  `FrFileField`, `FrDateField`, `FrDateRangeField` and `FrTimeField` take it too.

  ```vue
  <fr-text-field
    v-model="password"
    label="Password"
    required
    :type="shown ? 'text' : 'password'"
    :end-icon="shown ? 'mdi-eye' : 'mdi-eye-off'"
    @end-icon-click="shown = !shown"
  />
  ```

- **`FrTextarea`**: a field of several lines, in `FrTextField`'s look and with its label above
  it in the same way. It takes the same `label`, `description`, `label-icon`, `required`, `rules`,
  `error`, `invalid`, `hint`, `size`, `width` and `id` props, with `rows` (3 by default) and
  `auto-grow`. Class and style go on the labelled group; other attributes, such as `counter`, go
  on to VTextarea.

- **`FrThemeMenu`**: a button showing the picked theme's icon, opening a menu of the app's themes
  and System. It only reports the pick through `v-model` (a theme's id, or `system` to follow the
  device): the app applies it. `FrAppShell` and `FrAppFrame` have one already: use it alone only
  in a frame of your own.

- **`FrDisplayScale`**: shows everything in its default slot larger, for a screen read from
  across a room, such as a wallboard. The text, from `FrText`'s variants to Vuetify's type
  classes and card titles, the icons and progress bars grow with the window's width, from 1.1rem up to 1.6rem for
  body text. `size` is `large`, the default and so far the only size. Give a card more room with
  `FrCard`'s `padding="large"`.

  ```vue
  <fr-display-scale>
    <fr-grid :max-columns="3">
      <fr-card v-for="bed in beds" :key="bed.id" :title="bed.name">{{ bed.status }}</fr-card>
    </fr-grid>
  </fr-display-scale>
  ```

- **`FrText`**: text in a step of the type scale (`variant`, `body1` by default), rendered as that
  step's element unless `as` names another (`span` within a line). `weight`, `muted`, `color`,
  `align`, `truncate`, `lines` and `max-width` style it. `to` makes it the app's `RouterLink`, so
  a link in a sentence navigates without reloading the page; an `a` (`to`, or `as="a"` with an
  `href`) is in the primary colour and always underlined, so it reads as a link without a hover.
  `link` on any other element makes it act as a button.

  ```vue
  <fr-text>Plant out once the <fr-text as="span" to="/frost-dates">last frost</fr-text> passes.</fr-text>
  ```

- **`FrTimeline`**: events in order down a line, each marked by a dot, every one on the same
  side, its content from the `item` slot (given the `item` and its `index`). `color` gives each
  dot's colour, a tone or a hue, and `status-label` what that colour means, such as Failed, read
  out before the content as the colour cannot be: each is the key of a field of the item, or a
  function of it. A dot with no colour is a soft grey. `size="small"` makes it compact. It is a
  list, so its length is read out. Generic over the items' type, so the slot's item is typed.

  ```vue
  <fr-timeline :items="runs" :color="toneOf" status-label="outcome">
    <template #item="{ item }">{{ item.title }}</template>
  </fr-timeline>
  ```

- **`FrTile`**: a small block filled with a colour that says something about it, such as a
  build's status, its text in the contrasting colour. `color` (required) is a tone, a hue or a
  registered colour; `neutral` is the page's surface. `variant="tonal"` is a pale tint with its
  text in the colour. `status-label` says what the colour means, such as Failed, read out before
  the content as the colour cannot be. `padding` is `x-small` (12px, unset), `xx-small` (6px
  by 8px) or `none`; `medium` and `small` still work for those two, but are deprecated.
  `dimmed` makes it recede, `dashed` gives it a dashed edge, `striped` hatches it, and `taped`
  edges it in hazard tape. In a row of tiles, `grow` takes the spare width ahead of the others,
  `wide` a whole line, `share` a percentage of the width, and `fill` the full height of what
  holds it. With `href` (a new tab unless `target` says), `to` or `@click` it is a link or a
  button, and brightens on hover; otherwise it does not. Muted FrText and text buttons inside
  take the tile's text colour.

  ```vue
  <fr-inline wrap>
    <fr-tile v-for="build in builds" :key="build.id" :color="toneOf(build)"
             :status-label="build.status" :grow="build.running" :to="`/builds/${build.id}`">
      <fr-text variant="subtitle2" as="span" weight="bold">{{ build.name }}</fr-text>
      <fr-text variant="caption" muted>{{ build.duration }}</fr-text>
    </fr-tile>
  </fr-inline>
  ```

- **`FrTileActions`**: buttons on an `FrTile`, see-through until the tile is hovered or holds
  focus, or always shown with `shown`, such as a pin on a pinned tile. They keep their space
  while hidden, so the tile does not change shape, and can still be tabbed to; on a screen with
  no hover they always show. The `FrBtn`s inside are text buttons in the tile's text colour,
  unless they say otherwise.

  ```vue
  <fr-tile color="danger" status-label="Failed">
    <fr-inline gap="small">
      <span>Build 39</span>
      <fr-tile-actions :shown="pinned">
        <fr-icon-btn icon="mdi-pin" label="Pin build 39" size="small" @click="pin" />
      </fr-tile-actions>
    </fr-inline>
  </fr-tile>
  ```

- **`FrDiary`**: a column of the days that have records, newest first, beside the shown
  day's records, with Older and Newer buttons either side of its heading. Modelled on
  vigilant-harvest-app's DayTimeline. Give it `records` and `dateOf`, which returns a record's
  date (a date string, timestamp or Date), read as the local day it falls on; a date-only string
  such as `'2026-05-01'` is that day. Records whose date can't be read are left out. `v-model`
  holds the shown day as YYYY-MM-DD; when it names no day with records, the newest is shown and
  v-model told. Days more than one apart have a `...` between them. The `day` slot (the day's
  content) and `actions` (beside its heading) get the `day` and its `records`, typed by the
  records given; `empty` shows when there are none. Each column scrolls past `max-height`
  (75vh unless given: a CSS length, or pixels). With `fill`, the diary takes the rest of the
  window below where it starts, less what follows it on the page, so the page does not scroll.
  It measures again when the window or the page changes size, but not when the page scrolls.
  It is never less than 300px, and `max-height` has no effect. To change the two heights with
  a class, set `--fr-diary-max-height` or `--fr-diary-min-height` on the diary.

  ```vue
  <fr-diary v-model="selectedDay" :records="journalEntries" :date-of="(e) => e.entryDate">
    <template #day="{ records }">
      <p v-for="entry in records" :key="entry.entryId">{{ entry.entry }}</p>
    </template>
    <template #empty><p>No entries yet.</p></template>
  </fr-diary>
  ```

- **`FrSnackbarQueue`**: push messages onto its `v-model` array and it shows them as snackbars,
  one after another, taking each off the array as it does. A message is a string or an object of
  snackbar settings (`{ text, color, timeout }`, an `onDismiss`, a `promise`). It is rounded and
  dismissable (`closable`) by default; the caller's settings win, and a message's own win over
  both. The `text`, `header` and `actions` slots (the last given `props` that dismiss) and `item`
  (the whole snackbar) get the message, each passed on only when given. A ref exposes `clear()`.
  VSnackbarQueue renders no element of its own and passes `class` and `style` to no snackbar, so
  style them with `content-class` or a message's own `class`.

  ```vue
  <fr-snackbar-queue v-model="messages" timeout="2000" />
  <!-- then, in a handler: messages.value.push({ text: 'Saved', color: 'success' }) -->
  ```

- **`FrToggleSwitch`**: an on/off switch, compact, primary and inset, with its own props as
  `FrCheckbox` has: `v-model` (a boolean), `label` or the `label` slot (which stays clickable),
  `description` under it, `id` (on the input), `disabled`, `readonly`, `error` (a message in
  place of the description), `invalid`, and `required`, which says so once it is left off and
  makes an enclosing form invalid. `size="small"` gives a narrower track and thumb, for a dense
  row such as a table's. A message under it takes space only while there is one.

  ```vue
  <fr-toggle-switch v-model="enableEdit">
    <template #label><fr-icon :icon="enableEdit ? 'mdi-lock-open' : 'mdi-lock'" /></template>
  </fr-toggle-switch>
  ```

- **`FrTooltip`**: a hint shown while what it wraps is hovered or holds focus. Put what it
  describes in the default slot: it is wrapped in an inline-flex span, and the first focusable
  element inside is described by the tooltip unless it is described already. The tooltip shows
  the `text` prop, or the `content` slot in its place, on the `location` side (`top`, `bottom`,
  `left` or `right`; `top` unset). `disabled`, or no text and no content, keeps it shut. Without
  a default slot it opens only from code: other VTooltip props, such as `model-value`, `target`,
  `open-delay` and `open-on-hover`, pass through. For plain text on one element,
  `v-fr-tooltip` is shorter.

  ```vue
  <fr-tooltip text="Copy the link">
    <fr-icon-btn icon="mdi-content-copy" label="Copy" />
  </fr-tooltip>
  ```

- **`FrTree`**: items nested under one another, each opening by its arrow to show its children.
  Clicking an item makes it the current one, held by `v-model` (`null` for none); clicking it
  again keeps it. When `v-model` points at an item inside shut branches, they open so it shows.
  `item-label` (default `title`), `item-value` (default `id`) and `item-children` (default
  `children`) name the keys read from each item. `item-title` still works, but is deprecated. `label` names the tree for assistive tech, and
  `size="small"` gives compact rows. It has no slots.

  ```vue
  <fr-tree v-model="article" :items="articles" label="Knowledge base" size="small" />
  ```

- **`FrFieldGroup`**: a label above a field, with an optional `icon`, a `required` asterisk
  (hidden from assistive technology) and a `description` under it, which the `description` slot
  replaces. `field-id` points the label at the one field it is for; `box-id` wraps the content in
  a div with that id. `size="small"` gives a smaller label. The label and description get ids of
  their own. Use it directly only to label a group of fields, such as an hour and a minute
  picker; the single fields will build it in. It keeps its label above under an `inside` default,
  as it has no box to put it in. Give each field in a flex row the
  `fr-field-group--field` class (from `styles.css`) to share the width without overflowing.

  ```vue
  <fr-field-group label="Sowing time" description="24-hour clock">
    <fr-inline>
      <fr-select v-model="hour" :options="hours" class="fr-field-group--field" />
      <fr-select v-model="minute" :options="minutes" class="fr-field-group--field" />
    </fr-inline>
  </fr-field-group>
  ```

- **`FrGrid`**: a CSS grid in which each child is a cell. It fits as many columns of at least
  `min-item-width` (240px) as it can, up to `max-columns`, stretching them to fill the row
  (`:stretch="false"` leaves empty columns at the end instead). Given `weights` (`[2, 1]`), the
  columns take those proportions, stacking into one once the narrowest would be under
  `min-item-width`; it watches its own width for that. `gap="small"` spaces cells 4px apart
  rather than 12px; `min-row-height` and `uniform-rows` size the rows; `align` places cells in
  their row. Cells may shrink below their content's width (`styles.css`), so nothing overflows
  its column.

  ```vue
  <fr-grid :max-columns="3">
    <fr-card v-for="plot in plots" :key="plot.id" :title="plot.name" />
  </fr-grid>
  <fr-grid :weights="[2, 1]">
    <plot-map />
    <plot-details />
  </fr-grid>
  ```

- **`FrStack`**: lays its children out one under another, 12px apart (`gap="small"` for 4px,
  such as a label over its value), each stretched to its width unless `align` (`start`,
  `center`, `end`) says otherwise. `grow-last` gives the last child the spare height, such as
  the final card of a column reaching its foot. `fill` makes it as tall as what holds it and no
  taller: with `grow-last` the last child takes what the others leave, and with `shrink-last` it
  keeps to its own height but gives up what there is no room for; either way it scrolls within
  that, given `overflow-y-auto` or an `FrScrollArea`. `max-width` holds it to the start at that
  width rather than centring it as `FrContainer` does, and `min-height` keeps it at least that
  tall; both take pixels or any CSS length.

  ```vue
  <fr-stack fill grow-last>
    <fr-text-field v-model="filter" label="Filter" />
    <fr-scroll-area><plant-list :filter="filter" /></fr-scroll-area>
  </fr-stack>
  ```

- **`FrSidebar`**: a narrow aside (the `aside` slot), such as a menu or filters, beside main
  content (the default slot) that takes the rest of the row, 12px apart. Once the main content
  would be narrower than half the row, the aside moves above it, or below it with `side="end"`.
  `aside-width` is its width: 240 unset, in pixels or any CSS length. `aside-label` makes it an
  `<aside>` landmark of that name, for screen reader users to jump to. `sticky` keeps it in view
  as the page scrolls (a number keeps it that many pixels below the top, such as under an app
  bar), only while it sits beside the main content, so it never covers it. `fill` shares out the
  height: `both` grow to the taller of the two, such as a card beside a list; `main` grows the
  main content to at least the aside's height; `aside` makes the aside as tall as the main
  content and no taller, scrolling within it (a `fill` `FrCard` scrolls its body), and 320px
  tall once it has moved above or below.

  ```vue
  <fr-sidebar aside-label="Filters" :sticky="72">
    <template #aside><plant-filters v-model="filters" /></template>
    <plant-list :filters="filters" />
  </fr-sidebar>
  ```

- **`FrSplitter`**: two panes (the `first` and `second` slots) side by side, or one above the
  other with `direction="column"`, with a handle between them that the viewer drags, or moves
  with the arrow keys (Home and End for the limits), to share out the space. `v-model` is the
  first pane's share, in percent (50 unset), kept between `min` and `max` (10 and 90), so the app
  can remember it; it updates as the handle moves. `label` names what the handle resizes, such as
  Instruments, and is required: the handle is a focusable separator. `height` is in pixels or any
  CSS length; unset, it fills what holds it. Each pane is one cell that what it holds fills, and
  scrolls past its edges; a `fill` `FrCard` scrolls its own body instead.

  ```vue
  <fr-splitter v-model="layout.instruments" label="Instruments" height="calc(100vh - 64px)">
    <template #first><instrument-list /></template>
    <template #second><reading-chart /></template>
  </fr-splitter>
  ```

- **`FrSurface`**: a plain, rounded background for a region of the page, its content inset by
  `padding` (`none`, `x-small` 12px, `small` 16px, `medium` 24px unset, `large` 32px), as
  `FrCard`'s is.
  Surfaces stacked one after another are 12px apart (a flex container's gap spaces them
  instead). `color` (a tone or a hue), `tonal` (a pale tint of `color`, its text in the colour),
  `transparent` (just the padding, such as to inset a card from a drawer's edges), `bordered`,
  `raised`, `floating` (a deep shadow) and `accent` (a stripe down its start edge) set its look,
  as on `FrCard`, and win over VSheet's own `border` and `elevation`.
  `sticky="bottom"` keeps it at the bottom of the window while what holds it is on screen,
  coming to rest after the content before it, such as a save bar at the end of a form. `label`
  makes it a region of that name. `height` and the rest of VSheet's attributes pass through.
  `pinned="bottom"` still works as `sticky="bottom"`, but is deprecated.

  ```vue
  <fr-surface sticky="bottom" floating padding="small">
    <fr-inline>
      <fr-spacer />
      <fr-btn label="Save" color="primary" />
    </fr-inline>
  </fr-surface>
  ```

- **`FrStamp`**: large words at a slight tilt inside a bordered, tinted frame, like a rubber
  stamp, such as Embargo across a wallboard. The words come from `text` or the default slot and
  show in capitals; with neither, there is no stamp. `color` is `danger` (unset), `warning`,
  `success` or `info`. Given `src` and `alt`, it draws that picture (an `FrImage`, up to `width`)
  with the stamp across its middle, sized to the picture's width; alone, the stamp shrinks with
  the window on a phone.

  ```vue
  <fr-stamp v-if="report.embargoed" text="Embargo" :src="report.chart" alt="Sales by region" />
  ```

- **`FrSteps`**: the steps of a process in order, such as a wizard's, each marked done (a green
  tick), current (primary, `aria-current="step"`) or still to come (grey, numbered), with a
  connector between them. `v-model` holds the current step's value, and picking a step emits its
  value, unless `readonly`, which only shows where things are. Steps are plain values, or objects
  read through `option-label` (`label` unset), `option-value` (`value`), `option-description` (a
  line under the label) and `option-disabled` (a step that can't be picked, such as one not yet
  reached), each a key or a function of the step; the functions are typed by the steps given.
  `orientation="vertical"` stacks them in a column, each label beside its marker, as a side rail.
  In a row, the connectors shrink and the labels wrap to fit; a row too long even then scrolls
  sideways. `id-prefix` gives each step an id. Done and to come are read out as "completed" and
  "not started", in English.

  ```vue
  <fr-steps v-model="stage" :steps="stages" option-description="hint" aria-label="New planting" />
  ```

- **`FrInline`**: lays its children out side by side, 12px apart (`gap="small"` for 4px), centred
  vertically unless `align` (`start`, `end`, `baseline`, `stretch`) says otherwise. `justify`
  shares out the spare width (`space-between`...), `wrap` lets the children wrap onto more lines,
  and `grow` makes them share the spare width of each line, such as a wall of tiles. To make an
  `FrInline` fill the spare width of a row it sits in, give it `class="flex-grow-1"`.

- **`FrAccordion`**: holds `FrAccordionPanel`s, each opening to show its content; opening one closes
  the others unless `multiple`. `v-model` is the open panel's `value` (an array with `multiple`, and
  `null` or `[]` closes them all); without it the accordion keeps its own. `size="small"` gives
  short titles (40px) that keep their height when opened, for long lists. `density="compact"` still
  works, but is deprecated. Its look is `FrCard`'s and is fixed: a caller's `variant`, `elevation`
  or `rounded` is ignored.

- **`FrAccordionPanel`**: one panel of an `FrAccordion`. Its props are `title`, `text`, `value`
  (what the accordion's `v-model` holds while it is open; without one it goes by position),
  `disabled` and `id`, which gives its title row `<id>-header`. The `title` slot falls back to the
  `title` prop and gets `{ expanded }`; it spans the row up to the expand icon. The body is the
  default slot, falling back to `text`. Other `VExpansionPanel` props (`expand-icon`, `eager`...)
  still work but are not typed. It carries no look of its own: `FrAccordion` gives it one.

```vue
<fr-accordion>
  <fr-accordion-panel title="Seeds">Sow in March.</fr-accordion-panel>
</fr-accordion>
```

### Finding parts in tests

Tests can find the parts below by these hooks. The hooks are a contract: they stay the same
when Vuetify changes what it renders inside a component. A test that uses a Vuetify class
(`.v-input`, `.v-overlay--active`...) can break with any Vuetify update.

| Part                                          | Hook                                                                             |
| --------------------------------------------- | -------------------------------------------------------------------------------- |
| A field's element around its input            | `.fr-field`, on every field with an input (`input.closest('.fr-field')`)         |
| A field's hint, or its error                  | the element that the input's `aria-describedby` names: `<id>-messages`           |
| A select's or an autocomplete's menu          | the element that the combobox's `aria-controls` names: `<id>-menu`               |
| A shown toast (`FrSnackbarQueue`)             | a visible `.fr-snackbar-queue__toast`                                            |
| A toast's text                                | `[role="status"]` in the toast                                                   |
| A dialog (`FrDialog`, `FrConfirmationDialog`) | `[role="dialog"]`, with `aria-modal="true"`                                      |
| Whether a dialog is open                      | `.fr-dialog--open`, on the dialog                                                |
| A dialog's title                              | `.fr-dialog__title`, which the dialog's `aria-labelledby` names                  |
| A breadcrumb                                  | `.fr-breadcrumbs__item`                                                          |
| `FrDataTable`'s paging footer                 | `.fr-data-table__footer`, in the page only while the rows do not fit on one page |

A toast or a dialog that closes stays in the page until its exit animation ends, about 200ms
in a browser. A dismissed toast is hidden at once, so check that the toast is visible. Role
queries, such as Testing Library's `getByRole`, skip hidden elements. A closed dialog loses
`.fr-dialog--open` at once. In unit tests, Vue Test Utils stubs the animations, so a closed
toast or dialog stays in the page, hidden or unmarked.

## Helpers

### Formatting

Functions that format values for display the same way in every app. Times take epoch millis, an
ISO string or a `Date`, and read in the viewer's own locale and time zone; a bare `YYYY-MM-DD`
is that day wherever the viewer is. A missing value (`null`, `undefined` or `''`) formats as
`PLACEHOLDER`, an em dash.

| Function                              | Gives                                                     |
| ------------------------------------- | --------------------------------------------------------- |
| `orDash(value)`                       | the value, or `—`                                         |
| `formatDate(time)`                    | Oct 26, 2026                                              |
| `formatDateTime(time, { seconds? })`  | Oct 26, 2026, 2:05 PM (or 2:05:09 PM)                     |
| `formatExactTime(time)`               | 2026-10-26 14:05:09.123 UTC, for a tooltip or a copy      |
| `formatRelativeTime(time, now?)`      | just now, 5m ago, 3h ago, 2d ago                          |
| `formatDuration(millis)`              | 12m, 1h 5m, 2d 3h                                         |
| `formatAge(days)`                     | 12d, 5mo, 2y 3mo                                          |
| `truncateMiddle(value, head?, tail?)` | 0x12ab…9f3e: the first 6 and last 4 characters by default |
| `formatJson(text)`                    | JSON indented by two spaces, or the text as it was        |

### Toasts

`useToast()` puts short messages, such as Saved, on the app's one queue of toasts. `FrAppShell`
and `FrAppFrame` show them. Without a frame, put one `FrSnackbarQueue` with no `v-model` at the
root of the app to show them.

- `show(text, options?)` shows `text`. `options` are `color` (a tone or any Vuetify colour),
  `timeout` (in milliseconds; -1 keeps the toast until it is dismissed) and `action`
  (`{ label, onClick }`, a button such as Undo, which also keeps the toast until it is dismissed).
- `success`, `info`, `warning` and `danger` take `text` and the same options except `color`,
  and set the colour.
- `clear()` dismisses the toast that shows and drops those waiting.

```ts
const toast = useToast();
toast.success('Planting saved');
toast.show('Bed deleted', { action: { label: 'Undo', onClick: restore } });
```

### The screen

`useScreen()`, called in a component's setup, tells an app about the viewer's screen without
reaching for Vuetify:

- `wide`: true from 840px up, where side-by-side layouts fit;
- `dark`: true while the current theme is dark;
- `setDark(dark)`: switches to the app's first dark (or light) theme, such as for a page embedded
  in a host that says which it uses. The choice is not stored, so the user's own choice in the
  theme menu comes back on the next visit.

```ts
const { wide, setDark } = useScreen();
// An embedded page, opened as page?theme=dark
setDark(new URLSearchParams(location.search).get('theme') === 'dark');
```

### Tooltips on any element

`v-fr-tooltip` puts Vuetify's tooltip on an element, shown on hover and focus:
`v-fr-tooltip="text"`, or `v-fr-tooltip="{ text, location }"` with `location` top, bottom, left
or right. No text (`null`, `undefined` or `''`) shows no tooltip, so a tooltip can come and go
with the data. `FeralComponents` registers it; without the plugin, import `vFrTooltip` into the
component. It is not `v-tooltip`, which `vite-plugin-vuetify`'s auto-import takes for Vuetify's
own directive.

```vue
<fr-chip v-fr-tooltip="planting.notes" :label="planting.name" />
```

## Development

| Script                  | Does                                                                     |
| ----------------------- | ------------------------------------------------------------------------ |
| `npm run dev`           | Runs the playground on http://localhost:5177, rendering the source live. |
| `npm run build`         | Builds the ESM bundle and type declarations into `dist/`.                |
| `npm test`              | Runs the unit specs (`test/unit/`).                                      |
| `npm run test:coverage` | The same, failing below 100% coverage of `src/`.                         |
| `npm run lint`          | ESLint, failing on any warning.                                          |
| `npm run typecheck`     | `vue-tsc` over source, specs and playground.                             |
| `npm run verify`        | Format check, lint, typecheck, coverage and build: what CI runs.         |
| `npm run test:package`  | Builds, then packs the package and uses it as an app would (see below).  |

### Publishing

By hand, as a private package of the `@feral-auth` npm org: bump `version`, merge to `master`,
then `npm publish` from `master`. `publishConfig.access` is `restricted`, so only the org's
members can see it; never publish it with `--access public`.

`prepublishOnly` cleans, runs `verify`, then `scripts/check-package.mjs`, which CI runs too. It
packs the package as npm would publish it, checks the tarball holds `dist/index.js`,
`index.d.ts` and `index.css` and no source or tests, installs it into a scratch app with `vue`
and `vuetify`, builds that app with Vite (importing `vuetify/styles`, the package and its
`styles.css`), and type-checks a file that uses its types. That catches what `verify` can't: a
file left out of the tarball, a broken `exports` entry, or types that don't resolve.

### The playground

Each component has its own page, listed in the playground's left-hand menu. A page is a file
named `playground/pages/<Component>Page.vue`, e.g. `FrCardPage.vue`. It is picked up
automatically and served at the component's name in kebab case (`#/fr-card`).

### CSS conventions

Each component's CSS follows these rules, so that a caller's utility classes behave the same on
every component.

- **Classes:** BEM names with the `fr-` prefix (`fr-card`, `fr-card__accent`, `fr-card--fill`),
  in an unscoped `<style>` block. Do not use `scoped`.
- **Layer:** put the rules in `@layer vuetify-components`. Vuetify's utility classes (`d-none`,
  `pa-4`, `mt-2` ...) are in a later layer. So they win over the component, as the caller
  expects. Write a rule outside the layer only when it must win over a utility class or over
  Vuetify's own component CSS. Say why in a comment.
- **Specificity:** Vuetify's component CSS is in the same layer and can load after ours. A rule
  on a Vuetify element must have more specificity than Vuetify's rule, for example
  `.v-card.fr-tile`, not `.fr-tile`.
- **Margins:** Vuetify 4 clears the margin of `html` and `body` only. A component that renders a
  heading, `p`, list, `pre` or `figure` clears that element's margin itself.
- **Shared CSS:** a rule that more than one component uses goes in `src/styles/`. Each
  component that uses it adds `<style src="../../styles/<file>.css"></style>`, and the build
  keeps one copy. Do not import a CSS file from TypeScript, because the build of the type
  declarations fails on it.
  - `tokens.css`: fonts, radii, the focus-ring width, background tints, the dimmed opacity,
    the stacking order (`z-index`) and the animation durations, as custom properties. Use the duration tokens for every transition: they become 0s when the user asks
    for less motion. Theme colours are not tokens, because Vuetify sets them on each theme's
    class and not on `:root`.
  - `patterns.css`: the layout patterns (field height, fill column, plain button).
  - `surfaces.css`: what FrCard and FrSurface share.
  - `tables.css`: what FrTable and FrDataTable share.
  - `tones.css`: the colour of each tone, as `--fr-tone` and `--fr-on-tone`.
  - `hues.css`: a hue as text (FrChip, FrText, FrIcon), blended with the text colour so that
    it is easy to read on every theme.

### Prop conventions

- **Declaration:** declare props at runtime, with `defineProps({ ... })`, and give a list of
  words a `validator`. Use type-based props (`defineProps<{ ... }>()`) only for a component
  that is generic over its items, such as FrDataTable, FrDiary and FrTable. FrDialog,
  FrConfirmationDialog and FrTimeline are older exceptions.
- **Words:** a size is `size` with `small`, `medium`, `large` or `x-large`. A colour is
  `color` with a tone (`primary`, `success`, `info`, `warning`, `danger`) or a hue.
- **Padding:** `padding` uses one scale: `none`, `xx-small` (6px by 8px), `x-small` (12px),
  `small` (16px), `medium` (24px) and `large` (32px). A component takes the part of the scale
  that suits it. FrListItem's `small`, `medium` and `large` are older sizes, which 2.0 moves
  onto the scale.
- **Renames:** keep the old name as a deprecated alias until the next major release. Say so
  in the prop's comment, the README and the CHANGELOG's **Deprecated** section.

# Changelog

All notable changes to `@feral-auth/vue-components` are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the package uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

A major version lists its **breaking changes** first, then the steps to **upgrade from the previous
major version**. Changes users will see without the app changing anything are listed under
**Changed**.

## [1.8.1] - 2027-01-01

### Fixed

- **The page stays where it is while a dialog is open.** Opening an FrDialog, FrConfirmationDialog
  or FrCommandPalette on a scrolled page no longer moves the page or makes Safari on an iPhone
  resize its window. This is a precaution: a dialog's buttons were once seen to miss their taps
  there, and a tap on the close button confirmed instead. That comes and goes, so it is not proven
  that this cures it. The page behind still doesn't scroll, and nothing looks different.

## [1.8.0] - 2026-12-31

### Added

- **FrDateRangeField shows when a range is cut off.** A range too long for the field ends in an
  ellipsis. The whole of it is in a tooltip, on hover and keyboard focus, and above the open
  calendar, for touch screens. Given an `id`, that line is `<id>-range`.

### Changed

- **FrDateRangeField writes a range in less space**, saying what both days share once: "Dec 4 – 21,
  2026" rather than "Dec 4, 2026 – Dec 21, 2026", in the order of the app's language. A range of one
  day shows that day once. A test that reads the field's text needs the new one, whose dash may
  have thin spaces around it. An app's own `fullDate` format no longer changes the field.

## [1.7.1] - 2026-12-29

### Fixed

- **A table's row of icon buttons stays on one line.** In an FrDataTable or FrTable, a cell of
  nothing but `FrIconBtn`s, each alone or in an `FrTooltip`, no longer breaks them onto two lines
  when the table is narrow. The other columns wrap their text instead. A cell holding anything
  else still wraps.

## [1.7.0] - 2026-12-29

### Added

- **FrCopyField's `show-button`** says when its copy button shows, on a device that can hover:
  `hover`, the default and as before, or `always`, for a value the user is there to copy, such as
  a secret shown once.

### Fixed

- **FrCopyField wraps long text** where it is wider than its space, such as a key in a dialog on a
  phone. It used to run past the edge and take the copy button out of view.

## [1.6.0] - 2026-12-22

### Added

- **FrTimeField**, a field for a time of day, beside FrDateField. It takes typing (`930`, `9:30`,
  `9.30pm`...), which takes effect on Enter or on leaving the field, and its clock button or
  ArrowDown opens a clock: pick the hour, then the minutes. v-model is a local `HH:mm` on a
  24-hour clock, or `null`. `format="ampm"` shows `2:30 PM`; `min`, `max` and `step` bound what
  the clock offers. Text that is no time, or outside `min` and `max`, stays as typed with an error,
  and the model is `null` until it is fixed. Given an `id`, the clock button is `<id>-open` and the
  clock `<id>-menu`.
- **FrTextField's `start` slot** takes the place of the start icon, inside the field before the
  value, such as for a button.
- **`timeField` labels** in FrLabelsProvider: the clock's name, the button's, and FrTimeField's
  error messages.

## [1.5.3] - 2026-12-15

### Fixed

- **FrDiary `fill` scrolls again.** Its one-line rule tied with VRow's `flex-wrap: wrap` in
  specificity, so where Vuetify's grid CSS loads after the library's, the row wrapped, each column
  grew to its content, and the page scrolled instead. The rule now has two classes and wins in
  every order. A caller's single class no longer overrides the filled row's height; set
  `--fr-diary-min-height` as before.

## [1.5.2] - 2026-12-13

### Added

- **The README now covers every component.** FrAppShell, FrAppNavigationDrawer, FrAppUserMenu,
  FrAppSettingsMenu, FrAppLogo, FrThemeMenu, FrCommandPalette, FrCopyField, FrCheckboxGroup,
  FrConfirmationDialog and FrContainer each have an entry, and the table at the top of
  "Components" lists all of them. A new "Toasts" section under "Helpers" describes `useToast`.
- **USAGE.md, a guide to choosing a component**, ships in the package. It groups the components
  by need (lay out a page, show many records, pick from options...) and says when to use each
  one and when to use its neighbour. It also gives the rules for every screen, five short
  recipes and the helpers to use in place of local code. An app's `CLAUDE.md` can point agents
  to `node_modules/@feral-auth/vue-components/USAGE.md`.

### Fixed

- **README examples use the current props.** The FrDialog and FrFieldGroup examples gave FrSelect
  and FrAutocomplete `items`, where the prop is `options`, and the FrPage example gave
  FrDataTable `headers`, where the prop is `columns`. The FrFieldGroup and FrSpacer examples lay
  out their row with `FrInline` in place of a `div` with utility classes.

## [1.5.1] - 2026-12-13

### Fixed

- **FrBtn `wrap` now makes the button taller in every app.** Its height rule had the same
  specificity as Vuetify's own fixed height, so the stylesheet that loaded last won. Where an app
  loads Vuetify's button styles after the library's, the button stayed one line tall and cut off
  the wrapped lines. The rule is now more specific, so it wins in either order.
- **FrBtn `wrap` and FrCard `wrap-title` break a word only when it can't fit on a line by
  itself.** Before, a button in an auto-width table column could make the column narrower than
  its longest word, and then each long word broke ("Fertilizatio / n").

## [1.5.0] - 2026-12-13

### Added

- **FrDateField**, a field for one day. It shows the day in the app's locale, and a click opens a
  calendar under it. A click on a day picks it and closes the calendar. Its v-model is a
  YYYY-MM-DD day, or `null`. It takes `min`, `max`, `clearable`, `hint` and the other props of
  `FrDateRangeField` except `presets`, and `label-position="inside"` too. Given an `id`, the
  calendar is `<id>-menu` and its days `<id>-day-<YYYY-MM-DD>`, as in `FrDateRangeField`.
- **A subtitle on FrPageTitle and FrPage**: a `subtitle` prop or slot shows one quieter line
  under the title, such as a plant's category. The actions sit beside the title and the
  subtitle. On a phone, FrPage insets the subtitle with the title, in line with the cards below.
- **FrBtn `wrap`** lets long text wrap onto more lines, and the button grows taller. It works
  with `align="start"`, where the text otherwise ends in an ellipsis, and with centred text.
- **FrCard `wrap-title`** lets a long title and subtitle wrap onto more lines rather than end in
  an ellipsis. An app no longer needs scoped CSS on Vuetify's `.v-btn__content` or
  `.v-card-title` for either.
- **Hooks for tests**, listed in the README under "Finding parts in tests". Tests can find a
  field (`.fr-field`), a shown toast (`.fr-snackbar-queue__toast`), whether a dialog is open
  (`.fr-dialog--open`), a breadcrumb (`.fr-breadcrumbs__item`) and `FrDataTable`'s paging
  footer (`.fr-data-table__footer`) without Vuetify's classes. A field's hint, a menu, a toast's
  text and a dialog's title are found through the ARIA attributes that already name them. The
  README lists these hooks as a contract.

### Fixed

- **FrSelect and FrAutocomplete: the combobox's `aria-controls` now names its menu,
  `<id>-menu`.** Before, it named `menu-v-<n>`, the id Vuetify makes for its own menu. No element
  has that id, so a test or a screen reader that followed `aria-controls` found nothing.

## [1.4.0] - 2026-12-12

### Added

- **Field labels inside the field.** `label-position="inside"` on `FrTextField`, `FrTextarea`,
  `FrSelect`, `FrAutocomplete`, `FrColorField`, `FrFileField` and `FrDateRangeField` puts the
  label inside the field as Vuetify's floating label, which moves to the top edge once the field
  holds a value. The field stays as tall and the label still names the input. The label icon and
  the required asterisk go inside too; the description stays above. Set it for the whole app with
  `app.use(FeralComponents, { labelPosition: 'inside' })`, or for part of a page with the new
  **`FrFieldDefaultsProvider`**. A field's own `label-position` wins. `FrSlider`,
  `FrSegmentedControl`, `FrFileDropZone` and `FrFieldGroup` keep their label above.

### Changed

- **FrTabs' selected tab is marked in primary**: primary text and a 3px primary bar along its top
  edge, which keeps it joined to its panel. The unselected tabs are now filled a shade towards the
  text colour rather than towards the background, so the row stands out from the page on every
  theme. Before, on the light theme the unselected tabs were the page's white, and on the dark
  themes the selected tab was hard to pick out.

## [1.3.1] - 2026-12-11

### Fixed

- **FrDiary `fill` no longer throws when the diary is mounted outside the document**, as a page's
  unit test mounts it by default. It looked for the body among the diary's ancestors and read past
  the top of the tree. It now observes the ancestors up to the body, or up to the top of the tree.

## [1.3.0] - 2026-12-11

### Added

- **FrDiary `fill`**, which makes the diary take the rest of the window below where it starts,
  less what follows it on the page, so the page does not scroll. Each column scrolls on its own,
  and the border between them runs the full height. It is never less than 300px.

### Changed

- **FrDiary's days column now stops at `max-height` too**, as the shown day does. The default is
  75vh for both. Before, the days column stopped at 70vh, and nothing could change it.
- **FrDiary's heights are now layer rules, not inline styles,** so a class can change them with
  no `!important`. Set `--fr-diary-max-height`, or `--fr-diary-min-height` for `fill`.

## [1.2.0] - 2026-12-11

### Added

- **FrAppFrame**, the frame for the pages shown to someone not logged in, such as the login page
  or a page not found. It has FrAppShell's bar with the logo, `title` and `subtitle`, a `toolbar`
  slot, the view padded as in FrAppShell, a skip link, and the app's toasts. With
  `storage-prefix`, it has the theme menu and keeps the theme under the same key as FrAppShell,
  so a user who picked a theme in the app sees it on the login page too.

## [1.1.0] - 2026-12-10

### Added

- **FrLabelsProvider**, which gives the components in its slot their built-in text, such as for
  another language. Give only the labels to change, such as
  `:labels="{ table: { next: 'Weiter' } }"`. A nested provider changes only its own labels. A
  component's own prop, such as FrBackToTop's `label`, still wins. `frDefaultLabels` holds the
  English text, and `useFrLabels()` gives your own components the same labels.
- **One set of words for props.** Each old name still works (see **Deprecated**):
  - FrDialog and FrConfirmationDialog `size`: `small`, `medium`, `large` and `x-large`.
  - FrAccordion `size="small"`, FrAlert `color`, FrOverlay `backdrop`, FrTree `item-label`, and
    FrSurface `sticky="bottom"`.
  - FrCard and FrSurface take the same look flags: `tonal`, `transparent`, `bordered`, `raised`
    and `floating`. FrCard gets `tonal`, `transparent` and `floating`, and FrSurface gets
    `tonal`.
  - `padding` has one scale: `none`, `xx-small` (6px by 8px), `x-small` (12px), `small` (16px),
    `medium` (24px) and `large` (32px). FrCard, FrSurface and FrListItem get `x-small`, and
    FrTile gets `xx-small` and `x-small`.
- **FrDiary `max-height`**, the tallest the shown day grows before it scrolls (75vh if not
  given).
- **Theme tokens in `tokens.css`:** background tints (`--fr-tint-faint`, `--fr-tint-subtle`,
  `--fr-tint-primary`), `--fr-dimmed-opacity` and the stacking order (`--fr-z-sticky` ...
  `--fr-z-skip-link`). Use them in your own CSS to match the components.
- **The README documents an FrTable depth that is not a step of 2:** keep `data-depth` and set
  `--fr-depth`, such as `style="--fr-depth: 37%"`.

### Changed

- **Colour words as text are easier to read.** FrText and FrIcon now blend a hue (`amber`,
  `cyan`, `indigo` ...) with the theme's text colour, as FrChip already did. Each hue is now 6:1
  or more against the page. Before, amber text on a light theme was 1.6:1. The tones (`primary`,
  `danger` ...) do not change.
- **Some tints and faded items have new values**, from the new tokens:
  - The FrFileDropZone area and FrTable detail rows: from 3% to 4%. FrTable row-group headings:
    from 5% to 6%.
  - FrListItem `highlighted`: from 6% to 8% primary, the same as a selected FrTable row.
  - FrListItem and FrTile `dimmed`: 0.6 (it was 0.7 and 0.45).
  - Disabled FrTable rows and FrSteps steps: Vuetify's disabled opacity (it was 0.5 and 0.6).
    The high-contrast theme now makes them clearer.
- **The FrSurface class `fr-surface--pinned-bottom` is now `fr-surface--sticky-bottom`,** for
  `sticky="bottom"` and the deprecated `pinned="bottom"` alike.
- **The search shortcut button in FrAppShell has no padding.** It lines up with the shortcut
  text that shows when there is no search field.
- **FrAppNavigationDrawer, FrAppShell, FrCommandPalette and FrCopyField no longer use scoped
  CSS.** Their classes are the same, but the rules no longer have a `data-v-` attribute.

### Deprecated

- **The FrFieldGroup classes `field-group`, `field-group__description` and
  `field-group--field`.** Their new names are `fr-field-group`, `fr-field-group__description` and
  `fr-field-group--field`, the same as the classes of the other components. FrFieldGroup and the
  fields that build on it put on the old names too, and `field-group--field` on your own fields
  still works. 2.0 removes the old names. Change `field-group--field` to `fr-field-group--field`
  in your templates, and `.field-group` in your CSS and test selectors.
- **These props and values.** Each one still works, and 2.0 removes it:
  - FrDialog and FrConfirmationDialog `size` `sm`, `md`, `lg` and `xl`. Use `small`, `medium`,
    `large` and `x-large`.
  - FrAccordion `density="compact"`. Use `size="small"`.
  - FrAlert `type`. Use `color`.
  - FrOverlay `dimmed`. Use `backdrop`.
  - FrTree `item-title`. Use `item-label`.
  - FrSurface `pinned="bottom"`. Use `sticky="bottom"`.
  - FrCard `variant`. Use `tonal`, or `transparent` with `bordered` for `outlined`.
  - FrTile `padding` `small` and `medium`. Use `xx-small` and `x-small`.
- **FrListItem `padding` `small`, `medium` and `large` will change size in 2.0.** Today they
  are 12px, 16px and 24px. In 2.0 they are on the shared scale: 16px, 24px and 32px. Use
  `x-small` for 12px now.

### Fixed

- **FrTile, FrTileActions, FrOverlay and FrFileDropZone no longer animate when the user asks for
  less motion** (`prefers-reduced-motion: reduce`). The other components already did not.
- **Utility classes now win over the layout of these components:** FrInline, FrGrid, FrSteps,
  FrTile, FrTileActions, FrButtonGroup with `full-width`, FrSegmentedControl with
  `field-height`, and FrCard and FrTabs with `fill`. Before, the component's own CSS won, so
  `class="d-none d-md-flex"` did not hide an FrInline. This also applies to the FrCard `sticky`
  position, and to the padding, opacity and height of FrTile. **Look at FrSteps:** a margin class
  on it now applies. Before, the component's own −6px margin won.
- **An FrCard and an FrSurface next to each other now get the 12px gap.** Before, only two
  FrCards or two FrSurfaces got it, so an FrCard straight after an FrSurface touched it.

## [1.0.1] - 2026-12-08

### Fixed

- **Text elements no longer get the browser's margins.** Vuetify 4 clears the margin on `html`
  and `body` only, so headings, paragraphs and `pre` got the browser's default margin. These
  components now set no margin of their own:
  - **FrText**, for each variant and each `as` element. A list keeps its indent.
  - The **FrCard** title with `heading-level`. The header spacing now comes from FrCard's
    padding only, the same as without `heading-level`. A VCardTitle in the default slot does not
    change.
  - **FrListHeader** with `heading-level`.
  - The day heading of **FrDiary**. The header row is about 36px lower.
  - The description of **FrFieldGroup**. It is now 4px under the label, not 12px.
  - **FrCodeBlock**.

  The caller's margin classes (`mt-4`, `mb-2` ...) still win. **Look at your spacing:**
  paragraphs next to each other move closer. For example, two body1 FrText in an FrStack with
  `gap="small"` were 36px apart, and now they are 4px apart. If you used the browser's margin
  as spacing, add a gap to the parent or a margin class to the element.

- **A margin class on an FrCard or FrSurface now wins over the 12px gap between two of them.**
  Before, `class="mt-4"` on the second card gave 12px, not 16px, and `mt-0` gave 12px, not 0.

## [1.0.0] - 2026-12-07

### Breaking changes

- **FrDialog `size`** is now `sm`, `md`, `lg`, `xl` or `auto` (420, 560, 800, 1140px, or
  `fit-content`), with `md` as the default. It was `small`, `medium` or `large` (500, 600,
  800px), with `small` as the default. `frDialogWidths` and `FrDialogSize` change to match.
- **FrDialog shows a Cancel button whenever `confirm-text` is set.** Before, Cancel showed only
  when `cancel-text` was given. Its label is Vuetify's localized "Cancel" unless `cancel-text`
  overrides it.
- **FrDialog's `cancel` event fires before the dialog closes**, and a new `close` event follows
  it. Before, the dialog closed and then `cancel` fired.
- **FrDialog's `confirm-loading` locks the dialog**: Cancel and the close button are disabled,
  and Esc and clicks outside do not close it, until loading stops.
- **`FrFieldGroupSize`** is now `'small' | 'large'`. `'default'` is gone; leave `size` unset
  instead. This breaks types only.
- **FrTree is no longer a VTreeview wrapper.** It has its own props: `items`, `item-title`,
  `item-value`, `item-children`, `label`, `size` and `v-model`, the current item's value. It
  passes on no slots, and VTreeview props such as `selectable`, `open-on-click`, `search` and
  `v-model:opened` are no longer typed. `item-value` defaults to `id`, not `value`.
  `frTreeDefaults` is removed.
- **FrTextField is no longer a VTextField wrapper.** Its `label` sits above the field instead of
  inside it, and it has its own props: `label`, `description`, `label-icon`, `label-icon-color`,
  `label-size`, `width`, `v-model`, `type`, `min`, `max`, `placeholder`, `hint`,
  `persistent-hint`, `error`, `invalid`, `prefix`, `suffix`, `icon`, `end-icon`, `clearable`,
  `disabled`, `readonly`, `required`, `rules`, `id` and `size`. Other VTextField props, such as
  `counter`, still reach the field but are no longer typed. The field is always solo, rounded and
  compact (comfortable with `size="large"`): `variant`, `density` and `hide-details` from the
  caller are ignored. Class and style land on the labelled group, not the VTextField.
  `frTextFieldDefaults` is removed.
- **FrTextarea is no longer a VTextarea wrapper.** Like FrTextField, its `label` sits above the
  field, and it has its own props: the same label props, `v-model`, `rows`, `auto-grow`,
  `placeholder`, `hint`, `persistent-hint`, `error`, `invalid`, `disabled`, `readonly`,
  `required`, `rules`, `id` and `size`. Other VTextarea props, such as `counter`, still reach the
  field but are no longer typed. Its look is fixed as FrTextField's, and class and style land on
  the labelled group. It starts 3 rows tall instead of Vuetify's 5. `frTextareaDefaults` is
  removed.
- **FrSelect is no longer a VSelect wrapper.** Like FrTextField, its `label` sits above the
  field, its look is fixed, and class and style land on the labelled group. Its options are
  `options`, read through `option-label` and `option-value` (`label` and `value` by default),
  not `items`, `item-title` and `item-value`. It has its own props: the label props, `v-model`,
  `options`, `option-label`, `option-value`, `option-description`, `option-disabled`,
  `return-object`, `multiple`, `chips`, `removable-chips`, `empty-text`, `placeholder`, `hint`,
  `persistent-hint`, `icon`, `clearable`, `loading`, `disabled`, `readonly`, `error`, `invalid`,
  `required`, `rules`, `id` and `size`. Its slots are `option` and `selection`, which get the
  option as `option`; `item` and `no-data` are gone. `frSelectDefaults` is removed.
- **FrAutocomplete is no longer a VAutocomplete wrapper.** It changes as FrSelect does, with
  the same props apart from `selection`, and adds `option-group`, `filter`, `allow-custom` and
  `has-more`, and the `search` and `load-more` events. Its one slot is `option`.
  `frAutocompleteDefaults` is removed.
- **FrFileField is no longer a VFileInput wrapper.** Its `label` sits above the field, its look
  is fixed, and class and style land on the labelled group. It has its own props: the label
  props, `v-model`, `accept`, `multiple`, `placeholder`, `hint`, `persistent-hint`, `error`,
  `invalid`, `icon`, `show-size`, `clearable`, `disabled`, `readonly`, `required`, `rules`, `id`
  and `size`. It is clearable by default, its icon sits inside the field, and its `v-model` is
  `null` (or `[]` with `multiple`) once cleared. The `selection` slot and `chips` are gone.
  `frFileFieldDefaults` and `FrFileFieldSelectionScope` are removed.
- **FrAccordion is no longer a VExpansionPanels wrapper.** Its own props are `v-model`,
  `multiple` and `density` (`'compact'` or unset). Its look is FrCard's and is fixed: `variant`,
  `elevation` and `rounded` from the caller are ignored. Other VExpansionPanels props still reach
  it but are no longer typed, and its default slot no longer gets `{ prev, next }`.
  `frAccordionDefaults` is removed.
- **FrAccordionPanel has its own props:** `title`, `text`, `value`, `disabled` and `id`. Other
  VExpansionPanel props still reach it but are no longer typed. The `actions` slot is gone, and
  the `title` slot gets only `{ expanded }`, which is all `FrAccordionPanelTitleScope` now holds.
- **FrAlert is no longer a VAlert wrapper.** Its `type` is `success`, `info`, `warning` or
  `danger`: `error` is now `danger`. Its own props are `type`, `title`, `text`, `live`, `size`,
  `icon`, `closable` and `v-model`, and it emits `close`. The `append` slot is now `action`.
  Its look is fixed: `variant`, `density` and `rounded` from the caller are ignored. Other VAlert
  props still reach it but are no longer typed. `frAlertDefaults` and `FrAlertSlots` are removed.
- **FrAvatar is no longer a VAvatar wrapper.** Its props are `image`, `alt`, `icon`,
  `icon-size`, `text`, `color` (a tone, a hue or a registered colour), `size` and `square`. The
  `badge` prop and slot are gone, and a caller's `rounded` is ignored. Other VAvatar props still
  reach it but are no longer typed. `FrAvatarSlots` is removed.
- **FrBadge is no longer a VBadge wrapper.** Its props are `content`, `max`, `dot`, `color` (a
  tone, a hue or a registered colour), `hidden`, `pulse` and `label`. The `badge` slot is gone.
  Other VBadge props, such as `location` or `icon`, still reach it but are no longer typed.
  `FrBadgeSlots` is removed.
- **FrBreadcrumbs is no longer a VBreadcrumbs wrapper.** It is a `<nav>` landmark around one, and
  its one prop is `items`, required, each `{ title, to?, href?, disabled? }`: plain strings are no
  longer items. The `divider` prop and slot are gone, and other VBreadcrumbs props, such as
  `density`, are ignored. Class and style land on the `<nav>`. `FrBreadcrumbsSlots` is removed.
- **FrCheckbox is no longer a VCheckbox wrapper.** Its props are `v-model`, `value`, `label`,
  `description`, `indeterminate`, `id`, `disabled`, `readonly`, `error`, `invalid` and
  `required`, and its one slot is `label`. Its look is fixed: compact and primary, with
  `hide-details="auto"`, so a caller's `density`, `color` or `hide-details` is ignored. Other
  VCheckbox props, such as `rules`, still reach it but are no longer typed. `frCheckboxDefaults`
  and `FrCheckboxSlots` are removed.
- **FrChip is no longer a VChip wrapper.** Its props are `label` (in place of `text`), `color`
  (a tone or a hue), `variant` (`tonal`, `filled` or `text`), `size` (`tag`, `x-small`, `small`
  or `large`), `square`, `icon`, `href`, `target`, `removable` and `disabled`, and it emits
  `remove`. `outlined`, `flat`, `elevated` and `plain`, `x-large`, and colours such as
  `green-darken-2` are no longer accepted. Its look is fixed, and other VChip props, such as
  `closable` or `filter`, still reach it but are no longer typed. The `prepend` and `append`
  slots are gone, and the default slot no longer gets the chip's selection state.
  `FrChipScope` and `FrChipSlots` are removed.
- **FrChipGroup is built from options.** It no longer holds chips in its default slot: it draws a
  chip for each of its `options` (required), read through `option-label`, `option-value`,
  `option-color` and `option-icon`, and its one slot is `option`. Its props are `v-model`,
  `options`, the four readers, `id-prefix`, `clearable`, `multiple`, `wrap` (in place of
  `column`), `emphasize-selected` and `size`. One chip is always picked unless `clearable`.
  `column`, `mandatory` and the chips' `variant` and `filter` are fixed; other VChipGroup props
  still reach it but are no longer typed.
- **FrBtn is no longer a VBtn wrapper.** Its props are `label` (in place of `text`), `color`
  (`primary`, the default, `neutral`, `success`, `info`, `warning`, `danger` or `contrast`),
  `variant` (`filled`, the default, `tonal` or `text`), `flat`, `size` (`x-small`, `small` or
  `large`), `icon` and `icon-position` (in place of `prepend-icon` and `append-icon`), `loading`,
  `disabled`, `full-width` (in place of `block`), `field-height`, `align`, `badge`, `badge-max`,
  `badge-color`, `badge-label`, `href`, `target`, `to` and `type`. Its slots are the default slot
  and `icon`; `prepend` and `append` are gone. Its look is fixed: a caller's `rounded` or
  `density` is ignored, and an icon button is rounded like any other, not a circle. Other VBtn
  props still reach it but are no longer typed. `frBtnDefaults` and `FrBtnSlots` are removed.
- **FrIconBtn is built on FrBtn.** Its props are `icon`, `label`, `color` (one of FrBtn's,
  `neutral` by default), `size` (`small` by default) and `disabled`. It is always a text button,
  and its corners are FrBtn's. `frIconBtnDefaults` is removed.
- **FrDialog's and FrConfirmationDialog's `confirm-color`** takes FrBtn's colours: `error` is now
  `danger`.
- **`frCardActionsDefaults` is removed.** FrCard's and FrDialog's action bars make the FrBtns in
  them text buttons themselves; a raw `v-btn` there is no longer made primary.
- **FrCard has its own props and is flat.** It is no longer a VCard wrapper: its props are
  `title`, `subtitle`, `heading-level`, `title-size`, `variant` (`flat`, the default, `tonal` or
  `outlined`), `padding`, `bordered`, `raised`, `color`, `selectable`, `selected`, `accent`,
  `fill`, `width` and `sticky`. It was elevated with a shadow; it is now flat unless `raised`.
  Its content is inset 24px, not 16px, whether or not it has a header, so content no longer needs
  padding of its own. `flush` is replaced by `padding="none"`. The `prepend` and `append` slots
  and the `prepend-icon`, `append-icon`, `prepend-avatar` and `append-avatar` props are removed:
  use `title-end` or `header-end`. VCard's `text`, `elevation`, `rounded`, `density` and other
  props are no longer typed, and its look ignores them. `frCardDefaults` and the `FrCardSlots`
  type are removed.
- **FrAccordion is flat**, as FrCard now is, not raised.
- **FrTimeline is renamed FrDiary.** The tag is `<fr-diary>`, the root class `fr-diary`, and the
  types `FrDiaryDate` and `FrDiaryDayScope`. Only the names change.
- **FrCol has its own props:** `cols`, `sm`, `md`, `lg` and `xl`, each a span of 1 to 12,
  `'auto'` or `true`, typed as `FrColSpan`; a span outside them warns. It is no longer a VCol
  wrapper: `order` (and `order-md`...), `align-self`, `offset`, `xxl` and fractions such as
  `'2/5'` are no longer typed. They still reach VCol, where `order` and `align-self` are
  deprecated. The `FrColAlignSelf` type is removed.
- **FrRow has its own props:** `spacing` (`'none'` or unset), `align` and `justify`. It is no
  longer a VRow wrapper: the breakpoint forms (`align-md`, `justify-lg`...) and `align-content`
  are no longer typed, and reach VRow's deprecated props. `'default'` is no longer a `spacing`,
  and a caller's `density` or `no-gutters` is ignored. The `FrRowAlignContent` type is removed.
- **FrContainer has its own props:** `fluid` (still on by default), `max-width` and
  `fill-height`. It is no longer a VContainer wrapper: `tag` and VContainer's other props are no
  longer typed, and `frContainerDefaults` is removed. FrPage takes the same three props in place
  of VContainer's.
- **FrDivider has its own props:** `vertical` and the default slot, a label in the middle of the
  line, now in small, quieter text. It is no longer a VDivider wrapper: `inset`, `thickness`,
  `color`, `variant`, `opacity` and `length` are no longer typed, and its look ignores them. A
  labelled divider is a div round the line, which takes the caller's class.
- **FrForm's `validate()` resolves to `true` or `false`,** not `{ valid, errors }`, and its
  `submit` event passes the same boolean. Both now move focus to the first failing field. The
  default slot's `validate` matches. The `FrFormValidationResult` type is removed.
- **FrIcon has its own props:** `icon` (required), `size`, `color`, `start`, `end` and `label`.
  It is no longer a VIcon wrapper, and its default slot is gone, so an icon named as slot text
  (`<fr-icon>mdi-plus</fr-icon>`) shows nothing. `color` takes a tone, a hue or `contrast`, and
  warns at `error`; VIcon's other props are no longer typed.
- **FrImage has its own props:** `src` and `alt`, both required, and `width`, the widest it
  grows. It is no longer a VImg wrapper: `max-width`, `cover`, `aspect-ratio` and VImg's other
  props are no longer typed, and its slots (default, `placeholder`, `error`, `sources`) are gone.
- **FrInline's `grow` grows its children:** they share the spare width of each line, as a wall
  of tiles does. It used to make the FrInline itself fill the spare width of a parent flex row.
- **FrListHeader has its own props:** `title` and `heading-level`. It is no longer typed as
  VListSubheader: `color`, `inset`, `sticky` and `tag` still reach it but are no longer typed.
- **FrListItem has its own props:** `title`, `subtitle`, `icon` (in place of `prepend-icon`),
  `detail`, `active`, `href`, `target`, `to`, `disabled`, `highlighted`, `dimmed` and `padding`.
  It is no longer typed as VListItem: `prepend-icon`, `append-icon`, `value`, `rounded`, `color`
  and VListItem's other props still reach it but are no longer typed. It is always compact, even
  outside an FrList. Its slots are unchanged, and `append` falls back to `detail`.
- **FrList has its own props:** `padding` (`'none'` or unset) and `nav`. It is always compact,
  and no longer builds rows from `items`: its rows are its default slot, and its `title`,
  `subtitle`, `prepend`, `append`, `header`, `subheader` and `divider` slots are gone. `lines`,
  `v-model:selected` and VList's other props still reach it but are no longer typed, and a
  caller's `density` is ignored. `frListDefaults`, `FrListSlots`, `FrListRowScope` and
  `FrListPartScope` are removed.
- **FrMenu has its own props:** `v-model`, `location`, `position`, `keep-open`, `items`,
  `selected`, `id-prefix` and `width`, and the `select` event. It is no longer typed as VMenu:
  `target`, `open-on-hover`, `offset` and VMenu's other props still reach it but are no longer
  typed, and a caller's `close-on-content-click` is ignored (use `keep-open`). `location` takes
  only `bottom`, `bottom-start` (the default), `bottom-end`, `top`, `top-start`, `top-end`,
  `left` and `right`; it was unset, which opened the menu centred below its activator.
- **FrDataTable is laid out by `columns`,** each `{ key, label, sortable?, width?, align? }`, in
  place of VDataTable's `headers` (`title` becomes `label`). Its cell slots are `cell.<key>`, given
  only `{ item }`, in place of `item.<key>`; `no-data` is now `empty`; the `header.<key>` and
  `loading` slots are gone. Its own props are `columns`, `items`, `item-value` (`id` by default),
  `title`, `sort-by` (one `{ key, order }`, not an array), `page-size` (10, or `all`, in place of
  `items-per-page` and `-1`), `search`, `empty-text` (in place of `no-data-text`), `loading`,
  `label` and `size`. The paging footer shows only when the rows don't fit on one page, so
  `hide-default-footer` is no longer needed. It is always compact (`size="large"` is
  comfortable) and highlights rows; a caller's `density` and `hover` are ignored. VDataTable's
  other props still reach it but are no longer typed. `frDataTableDefaults` and
  `FrDataTableHeaderScope` are removed, and `FrDataTableCellScope` holds only `item`.
- **FrProgressBar has its own props:** `value` (0 to 100, one-way, in place of `v-model` and
  `max`), `segments`, `indeterminate`, `label`, `color`, `height` and `pinned`. It is no longer
  typed as VProgressLinear: `buffer-value`, `striped`, `clickable` and its other props are
  dropped. It is `primary`, 4px tall and rounded by default, not Vuetify's uncoloured square
  bar. Its default slot gets no scope and sits on a pill of the page's surface.
- **FrSkeleton has its own props:** `variant` (`text`, the default, `heading`, `paragraph`,
  `list` or `article`), `rows`, `width` and `label`. It is no longer typed as VSkeletonLoader:
  `type` is ignored, and `loading`, `boilerplate` and its other props are no longer typed. It no
  longer wraps content: its default slot is gone, so show it in place of the content with
  `v-if`. It is announced as a status named "Loading", not as an alert.
- **FrSlider has its own props:** `v-model`, `min`, `max`, `step`, `ticks`, `color`, `disabled`,
  `readonly`, `id` and the labelled fields' `label`, `description`, `label-icon`,
  `label-icon-color`, `label-size` and `width`, and the `end` event. It is no longer typed as
  VSlider: `thumb-label`, `show-ticks`, `density` and its other props are dropped, and its slots
  (`label`, `prepend`, `append`, `thumb-label`, `tick-label`) are gone. Its label sits above it,
  as every feral field's, not before the track. It is `primary`, and its ticks show whenever
  `ticks` is given. `frSliderDefaults` and `FrSliderSlots` are removed.
- **FrSpacer holds nothing:** its default slot is gone, so content given it is not shown. It is
  always an empty element that takes the free space in a flex row.
- **FrSpinner has its own props:** `size`, `color`, `thin` and `label`. It is no longer typed as
  VProgressCircular: it always spins, so `v-model`, `model-value` and `indeterminate` no longer
  show a ring of progress (use FrProgressBar), and `width`, `bg-color`, `rotate` and its other
  props are dropped. Its default slot is gone. It is `primary` by default, not the text's colour
  (`color="contrast"` keeps that), and is named "Loading" for assistive technology.
- **FrSheet is replaced by FrSurface:** FrSheet, `frSheetDefaults` and `FrSheetPadding` are
  removed. FrSurface takes the same place, with FrCard's padding sizes (24px by default, not
  16px) and its own look: `bordered`, `raised` and `color` replace VSheet's `border`,
  `elevation` and `color`, and win over them.
- **FrTable has its own props** and is no longer typed as VTable: `items`, `item-value`,
  `loading`, `empty-text`, `title`, `label`, `size`, `height`, `fixed-header`, `clickable-rows`,
  `paged`, `has-next`, `has-previous`, `pager-id`, `pager-labels`, `page-size` and
  `page-sizes`. `hover`, `striped`, `gridlines`, `fixed-footer` and `density` are dropped: it is
  compact unless `size="large"` (comfortable), and rows tint on hover only with
  `clickable-rows`. `height` is now the tallest it grows, not a fixed height, and it keeps the
  heading row in view unless `fixed-header` is false. The `caption` and `bottom` slots are gone,
  and the caller's attributes, `aria-label` included, land on a `<div>` around the table rather
  than on the VTable. Its headings are bold, and its cells have 6px of padding above and below.
  `frTableDefaults` is removed, and `FrTableSlots` is generic over the items' type.
- **FrTabs are folder tabs with their own props**, no longer a VTabs wrapper. Unselected tabs
  are filled a shade off the surface, the selected one in the surface colour joined to a panel
  that holds the default slot, with 24px padding (16px with `size="small"`). The primary
  slider is gone, and `fixed-tabs` is no longer the default. Options are plain values, or objects read through
  `option-label` (default `label`, not `title`), `option-value`, `option-disabled` and the new
  `option-closable`, each a key or a function; `{ title, value, prependIcon, disabled }`
  objects are no longer read as such, so an icon goes in the new `option` slot. New: `label`,
  `id-prefix`, `close-label`, `size="small"`, `fill` and a `close` event. Only `align-tabs`,
  `grow`, `fixed-tabs`, `show-arrows` and `center-active` are typed among VTabs' props, and
  `density` is set by `size`. `frTabsDefaults`, `FrTabsOption` and `FrTabsValue` are removed;
  `FrTabsSlotScope`'s `tab` is now `unknown`.
- **FrTooltip wraps what it describes** instead of handing out activator props. Its default
  slot is now what the tooltip describes, wrapped in an inline-flex span, and its content moves
  to the new `content` slot; the `activator` slot is gone. It opens when focus arrives anywhere
  inside the wrapper, and describes the first focusable element there by the tooltip unless
  that element is described already. `location` is `top`, `bottom`, `left` or `right`, and
  `top` unset (Vuetify's default was `end`). With no text and no content it stays shut. Other
  VTooltip props, such as `model-value`, `target` and `open-delay`, still pass through.
- **FrToggle is replaced by FrToggleSwitch**, a fixed look with its own props, as FrCheckbox
  has: `v-model` (a boolean), `label` or the `label` slot, `description`, `id`, `disabled`,
  `readonly`, `error`, `invalid`, `required` and the new `size="small"`. It is always compact,
  primary and inset, and a message under it takes space only while there is one: `color`,
  `base-color`, `inset`, `density` and `hide-details` from the caller are ignored. The
  `prepend`, `append`, `thumb`, `track-true` and `track-false` slots are gone. FrToggle,
  `frToggleDefaults` and `FrToggleSlots` are removed.

### Upgrading from 0.x

1. **FrDialog sizes:** rename `size="small"` to `sm`, or remove it to get `md`. Rename `medium`
   to `md` and `large` to `lg`. The widths changed too: sm is 420px (small was 500px), and md is
   560px (medium was 600px).
2. **FrDialog Cancel:** remove `cancel-text="Cancel"`, because the built-in button already says
   "Cancel" in the app's locale. Add `hide-cancel` to any dialog with `confirm-text` that must not
   have a Cancel button.
3. **FrDialog events:** `@cancel` handlers now run while the dialog is still open. A handler that
   resets a form or closes the dialog works as before. To run code after any close, including
   Esc and clicks outside, use `@close`.
4. **FrDialog while saving:** if the dialog passes `confirm-loading`, remove any code that
   disabled Cancel or stopped the dialog from closing during the save.
5. **FrDialog layout:** move buttons that were pushed to the left with CSS into the
   `actions-start` slot. Move content kept above a scrolling body into the `header` slot.
6. **FrFieldGroup:** remove `size="default"`, and replace `'default'` in `FrFieldGroupSize` values
   with `undefined` or `'large'`.
7. **Themes:** to keep the old menu order (Light first, and Light as the default), pass
   `themes: ['light', 'dark']` to `createFeralVuetifyOptions`. If the app reads
   `frThemeMenuOptions`, it now has five entries; `frThemeMenuSystemOption` holds System alone.
8. **FrTree:** bind the current item with `v-model` instead of `v-model:activated`, which held
   an array. Give items an `id`, or set `item-value`. Move anything drawn in its slots into the
   items' titles. Remove any use of `frTreeDefaults`.
9. **FrTextField:** labels move above the field by themselves. Replace `prepend-inner-icon` with
   `icon`, and `append-inner-icon` or `append-icon` with `end-icon`, listening to
   `@end-icon-click` instead of `@click:append-inner` or `@click:append`. Remove `hide-details`,
   `variant` and `density`: a field with no message takes no space under it, and `size="large"`
   gives the taller field. Use `required` in place of a rule that only checks for a value.
   `rules` works as before. Remove any use of `frTextFieldDefaults`.
10. **FrTextarea:** labels move above the field by themselves. Remove `variant`, `density` and
    `hide-details`, as for FrTextField, and any use of `frTextareaDefaults`. It now starts 3
    rows tall, not Vuetify's 5: add `:rows="5"` to keep a taller field.
11. **FrSelect:** rename `:items` to `:options`, `item-title` to `option-label` and `item-value`
    to `option-value`. An `:item-props` function that sets `title`, `subtitle` or `disabled`
    becomes `:option-label`, `:option-description` and `:option-disabled` functions. Remove
    `hide-details`, `variant` and `density`, and replace a class that only sets a width with
    `width`. Move content from the `item` slot to `option`, which gets `{ option, index }`, and
    replace the `no-data` slot with `empty-text`. Remove any use of `frSelectDefaults`.
12. **FrAutocomplete:** as FrSelect: `:options`, `option-label`, `option-value`, the `option`
    slot and `empty-text`. Remove any use of `frAutocompleteDefaults`.
13. **FrFileField:** a `:rules` function now gets the same shape as `v-model`: a `File` or `null`,
    or an array with `multiple`. Move the icon from `prepend-icon` to `icon`, and remove
    `chips`, the `selection` slot and any use of `frFileFieldDefaults`. Add
    `:clearable="false"` to keep it unclearable.
14. **FrAccordion:** remove `variant`, `elevation` and `rounded`, and any use of
    `frAccordionDefaults`. Add `density="compact"` for a long list of panels.
15. **FrAccordionPanel:** move anything in the `actions` slot into the `title` slot, and read
    only `expanded` in the `title` slot.
16. **FrAlert:** replace `type="error"` with `type="danger"`, including a type chosen at run time,
    such as one a store keeps. Rename the `append` slot to `action`. Remove `variant`, `density`
    and `rounded`, and any use of `frAlertDefaults`. Add `size="small"` to keep an alert compact.
17. **FrAvatar:** wrap an avatar that had `badge` in an `FrBadge`. Replace `rounded` with
    `square`. A `color` such as `error` becomes the tone `danger`.
18. **FrBadge:** put what the `badge` slot showed in `content`. Replace `color="error"` with
    `danger`, the default, and `v-model` with `hidden`.
19. **FrBreadcrumbs:** remove `density="compact"`, `class="pa-0 text-no-wrap overflow-hidden"`
    and `style="min-width: 0"`, which it now does itself. Turn string items into `{ title }`, and
    remove any `divider` prop or slot.
20. **FrCheckbox:** remove `density`, `color` and `hide-details`. Replace a `hint` with
    `description`, and a rule that only checks the box is ticked with `required`. Remove any use
    of `frCheckboxDefaults`.
21. **FrChip:** rename `text` to `label`. Replace `variant="flat"` with `filled`, and
    `outlined` with the default `tonal`; `size="x-large"` with `large`; `color="error"` with
    `danger`, and colours with a shade, such as `green-darken-2`, with their hue (`green`);
    `prepend-icon` with `icon`, and `label` (square corners) with `square`. Replace `closable`
    and `@click:close` with `removable` and `@remove`, and drop the chip from the list in the
    handler. Move content from the `prepend` slot into the default slot.
22. **FrChipGroup:** replace the chips in its slot with `:options`, and the chip's text and value
    with `option-label` and `option-value`. Rename `column` to `wrap`, and remove `color`,
    `variant`, `filter` and `mandatory`; add `clearable` to let the last chip be unpicked. A
    group of clickable chips that picks nothing, as in feral-authentication's three, becomes an
    `FrInline` holding the `FrChip`s.
23. **FrBtn:** rename `text` to `label`, `block` to `full-width`, and `prepend-icon` to `icon`;
    replace `append-icon` with `icon` and `icon-position="end"`. Replace `color="error"` with
    `danger`, and `color="default"`, `black` or `grey` with `neutral`; a hue such as `green` or
    `blue` becomes a tone. Replace `size="xs"` with `x-small`, `variant="flat"` with `flat`,
    `variant="outlined"` with `tonal`, and `variant="elevated"` with the default. Move content
    from the `prepend` slot into the default slot, and remove `density`, `rounded` and any use of
    `frBtnDefaults`. Buttons that set no colour stay primary.
24. **FrIconBtn:** replace `color="error"` with `danger`, and remove `variant` and any use of
    `frIconBtnDefaults`.
25. **FrDialog and FrConfirmationDialog:** replace `confirm-color="error"` with `danger`. Use
    `FrBtn` for buttons in their actions, and in FrCard's, rather than a raw `v-btn`, which is no
    longer made primary there. Remove any use of `frCardActionsDefaults`.
26. **FrCard:** replace `flush` with `padding="none"`, and remove the padding (such as
    `px-4 pb-4`) from content that had to line up with the title. Move a `prepend` or `append`
    slot's content, such as a star, into `title-end` (beside the title) or `header-end` (at the
    far end), and replace `prepend-icon` with an `FrIcon` there. Replace `text="..."` with the
    default slot, `variant="elevated"` and `elevation` with `raised`, and remove `rounded`,
    `density` and any use of `frCardDefaults` and `FrCardSlots`. A card that should still float,
    such as one in a menu, takes `raised`.
27. **Phone padding:** remove CSS that took away the side padding of the shell or of FrPage
    below 600px, or that inset an FrPageTitle (voracious-appetite-app's 15 lines in `App.vue`).
    A page that is not an FrPage, and has text outside a card, needs its own inline padding on
    a phone.
28. **FrDiary:** rename `FrTimeline` to `FrDiary`, `<fr-timeline>` to `<fr-diary>`, the
    `fr-timeline` class to `fr-diary`, and the types `FrTimelineDate` and `FrTimelineDayScope` to
    `FrDiaryDate` and `FrDiaryDayScope`. `<fr-timeline>` now names a new component (see Added),
    so a missed rename no longer fails to resolve: search for every `fr-timeline` and
    `FrTimeline`.
29. **FrCol:** replace `order` and `align-self` with Vuetify's classes (`order-first`,
    `align-self-center`), and `FrColAlignSelf` with `FrRowAlign`. No app uses them.
30. **FrRow:** replace `no-gutters` with `spacing="none"`, remove `spacing="default"` and
    `density`, and replace `align-md`, `justify-lg` and the other breakpoint forms with Vuetify's
    classes (`align-md-center`). Moving raw `v-row`s over (vigilant-harvest-app has 48), expect
    the standard 12px gap.
31. **FrContainer:** remove any use of `frContainerDefaults`. A page centred by an FrRow with
    `justify="center"` around a single FrCol, such as feral-authentication's LoginPage and
    voracious-appetite-app's DashboardPage, can take `max-width` instead.
32. **FrDivider:** remove `inset`, `thickness`, `color` and `variant`. A label built from two
    dividers and a span between them, such as vigilant-harvest-app's "Sowing" and "Planting" in
    PlantingDetailsTab, becomes `<fr-divider class="my-2">Sowing</fr-divider>`.
33. **FrForm:** replace `const { valid } = await form.validate()` with
    `const valid = await form.validate()`, and `result.valid` with the result itself
    (feral-authentication's ApplicationsAdmin, KeysAdmin, RolesAdmin and UsersAdmin). A `submit`
    handler that read `{ valid }` takes `valid` instead. Remove code that focused the first
    failing field.
34. **FrIcon:** move the name from the slot to `icon`: `<fr-icon>mdi-plus</fr-icon>` becomes
    `<fr-icon icon="mdi-plus" />` (feral-authentication's AuthorizationAdmin, twice). Replace
    `color="error"` with `danger`. An icon that says something on its own, such as a status, takes
    a `label`.
35. **FrImage:** rename `max-width` to `width` (feral-authentication's LoginPage and
    ApplicationPicker, voracious-appetite-app's DashboardPage). vigilant-harvest-app's raw
    `v-img` on its LoginPage can become an `FrImage` the same way.
36. **FrInline:** replace `grow` on an FrInline that should fill its parent row with
    `class="flex-grow-1"`. No app uses `grow`.
37. **FrListHeader:** replace `tag="h3"` with `:heading-level="3"`. No app uses FrListHeader.
38. **FrListItem:** rename `prepend-icon` to `icon` (the Logout rows in feral-authentication's and
    vigilant-harvest-app's App.vue). vigilant-harvest-app's raw `v-list-item`s
    (DeleteScheduleItemDialog ×5, ManagePlantSchedulesDialog ×2, PlantingYearDetailsPage) can
    become FrListItems as they are; a `<v-list-item-title>` child moves into the `title` slot.
39. **FrList:** write rows built from `items` out as FrListItems in the default slot, and
    remove `density` (vigilant-harvest-app's GardenMapDrawing; its menu moves to FrMenu's `items`
    in step 40). Replace `class="py-0"` with `padding="none"`. vigilant-harvest-app's four raw
    `v-list`s (DeleteScheduleItemDialog, ManagePlantSchedulesDialog ×2, PlantingYearDetailsPage)
    can become FrLists: drop `density="compact"`, keep `lines="two"`, and replace `class="pa-0"`
    with `padding="none"`.
40. **FrMenu:** replace `:close-on-content-click="false"` with `keep-open`, and a `location` of
    `start` or `end` with `left` or `right`. A menu opened at a point with `:target="[x, y]"`
    takes `:position="{ x, y }"`, and a list of FrListItems in it can become `items` and
    `@select`: vigilant-harvest-app's GardenMapDrawing becomes
    `<fr-menu v-model="menuOpen" :position="menuAt" :items="plotActions" @select="choose" />`,
    with Rotate's `disabled` in its item.
41. **FrDataTable:** rename `:headers` to `:columns`, and each header's `title` to `label`;
    rename `#item.<key>` to `#cell.<key>`, which gets only `{ item }`, and `#no-data` to `#empty`.
    feral-authentication's ApplicationsAdmin, KeysAdmin, RolesAdmin and UsersAdmin drop
    `item-value` only where it is `id`; theirs are not, so they keep it. vigilant-harvest-app's
    MapsPage: `:sort-by="[{ key: 'name', order: 'asc' }]"` becomes
    `:sort-by="{ key: 'name', order: 'asc' }"`, `:items-per-page="-1"` becomes `page-size="all"`,
    `hide-default-footer` goes, `no-data-text` becomes `empty-text`, and its `#item.name` and
    `#item.size` become `#cell.name` and `#cell.size`. Its tests that look for
    `.v-data-table-footer` will no longer find it for tables that fit on one page.
42. **FrProgressBar:** replace `v-model` or `:model-value` with `:value`, as a share of 100
    (`:model-value="12" :max="48"` becomes `:value="25"`); drop `rounded`, and `color="primary"`
    now that it is the default. A slot reading `{ value }` writes its text out instead. No app
    uses FrProgressBar.
43. **FrSkeleton:** replace `type` with `variant` and `rows`: voracious-appetite-app's
    RecipeDetailsPage (`type="heading, paragraph, paragraph"`) becomes `variant="article"`, and
    its `max-width="600"` becomes `width="600"`. A skeleton wrapping content with `:loading`
    becomes a `v-if` on the skeleton and a `v-else` on the content. A `list-item@3` becomes
    `variant="list" :rows="3"`.
44. **FrSlider:** drop `show-ticks` (ticks show whenever `ticks` is given), `thumb-label` and
    `density`. Move anything in its slots out beside it. No app uses FrSlider.
45. **FrSpacer:** move any content out of an `fr-spacer` to beside it. No app gives one content.
46. **FrSpinner:** drop `color="primary"`, now the default: feral-authentication's LoginPage. Drop
    `width`, or use `thin` for a 2px ring. vigilant-harvest-app's PlantDetailsPage and
    PlantEditPage replace their raw spinner, a `v-progress-circular` with `size="100"`,
    `width="10"`, `color="green"` and `indeterminate`, with
    `<fr-spinner size="100" color="green" />`, a 4px ring. A spinner showing progress through
    `v-model` becomes an FrProgressBar. Give `label` where "Loading" says too little, such as
    Loading plants.
47. **FrSheet:** rename `fr-sheet` to `fr-surface`. `padding="default"` (16px) becomes
    `padding="small"`, `padding="small"` (8px) has no match (`small` is now 16px), and no
    padding at all is now 24px. `border` becomes `bordered`, and `elevation` becomes `raised`
    (2) or `floating` (12). No app uses FrSheet, but vigilant-harvest-app's raw `v-sheet`s can
    move over: PlantingsPage, PlantsPage, PlotsPage, PlantingYearDetailsPage and
    PlantingYearsPage use `<v-sheet class="pa-4">`, which becomes
    `<fr-surface padding="small">`, and PlantEditPage's
    `<v-sheet class="pa-2" height="30vh" elevation="2">` becomes
    `<fr-surface padding="small" height="30vh" raised>`.
48. **FrTable:** replace `aria-label` with `label`, and drop `density="compact"`, now the
    default (`density="comfortable"` becomes `size="large"`). A `height` is now the most it
    grows, so voracious-appetite-app's RecipesPage (`height="65vh"`) no longer leaves space
    under a short list. Drop `hover`, `striped` and `gridlines`, and use `clickable-rows` for
    rows that open something. Move a `caption` slot's text to `label`, and a `bottom` slot's
    content out below the table. The apps' seven FrTables need nothing else: feral-authentication's
    two delete dialogs, vigilant-harvest-app's MapEditPage, and voracious-appetite-app's
    RecipesPage, IngredientsList, NutritionInfo and TimeAndYield. IngredientsList's quantity
    column can drop its own CSS for `shrink` and `data-align="end"`. vigilant-harvest-app's 19
    raw `v-table`s can move over: the plant tabs' `shrink-column` class becomes the `shrink`
    attribute, and PlantsTable, PlantingsTable, PlotsTable and PlantingYearsTable keep
    `height="50vh"`, now as a maximum.
49. **FrTabs:** give `{ title, value }` options `option-label="title"`, or rename `title` to
    `label`, and move a `prependIcon` into the `option` slot. Take the tabs out of any card
    around them, as the panel is a surface of its own, and put their content in the default
    slot. No app uses FrTabs, but vigilant-harvest-app's four raw `v-tabs` can move over:
    PlanningPage, PlantingDetailsPage, PlantDetailsPage and HarvestStatsPage each drop the
    `v-card`, `v-tabs-window` and `v-tabs-window-item`s around their tabs for
    `<fr-tabs v-model="tab" :options="..."><template #default="{ tab }">`, with a `v-if` per
    tab's content. Drop `color="primary"`, `fixed-tabs` and `bg-color="surface-light"`, which
    the look replaces. HarvestStatsPage's `eager` window items, which kept every tab's content
    rendered, become a `v-show` per tab.
50. **FrTooltip:** take the element out of `<template #activator="{ props }">`, drop its
    `v-bind="props"`, and put it straight into the `fr-tooltip`. Move rich content from the
    default slot into `<template #content>`. Change `location="start"` or `end` to `left` or
    `right`, and give `location="right"` where the tooltip should keep Vuetify's old side.
    vigilant-harvest-app's GardenMapDrawing, the only app use, opens its tooltip from code over
    a `target`: move its plot card into `<template #content>` and keep the rest.
51. **FrToggle:** rename `fr-toggle` to `fr-toggle-switch`, and drop `hide-details`, `density`,
    `color`, `base-color` and `inset`, which the look replaces. Move anything in its `prepend`
    or `append` slot out beside it. vigilant-harvest-app's MapEditPage, the only app use, needs
    only the rename and `size="small"` for its table row. Its two raw `v-switch`es can move
    over: DeleteScheduleItemDialog's (`color="error"`) becomes
    `<fr-toggle-switch v-model="confirmed" label="I want to delete this item" />`, and
    PlantingDetailsPage's lock keeps its icon in the `label` slot but loses its green and red.

### Added

- FrSteps: the steps of a process in order, such as a wizard's, each done (a green tick),
  current (primary) or still to come (grey, numbered), with a connector between them. `v-model`
  holds the current step's value; picking a step emits its value, unless `readonly`. Steps are
  plain values, or objects read through `option-label`, `option-value`, `option-description`
  and `option-disabled`, each a key or a function. `orientation="vertical"` stacks them in a
  column; in a row the connectors shrink and labels wrap, and a row too long scrolls sideways.
  `id-prefix` gives each step an id. The `FrStepsOrientation` and `FrStepsProps` types.
- FrTileActions: buttons on an FrTile, see-through until the tile is hovered or holds focus, or
  always with `shown`. They keep their space and can still be tabbed to, and always show on a
  screen with no hover. The FrBtns inside are text buttons in the tile's text colour.
- FrTile: a small block filled with a colour that says something about it, such as a build's
  status, its text in the contrasting colour, or a pale tint with `variant="tonal"`.
  `status-label` reads out what the colour means. `padding` is `medium` (12px), `small` or
  `none`. `dimmed`, `dashed`, `striped` and `taped` mark it out; `grow`, `wide`, `share` and
  `fill` size it in a row of tiles. With `href`, `to` or `@click` it is a link or a button and
  brightens on hover. The `FrTileColor`, `FrTilePadding` and `FrTileVariant` types.
- FrTable builds its rows from `items`, each through the `row` slot as a whole `<tr>`, under the
  `head` slot's heading cells, with `item-value` (`id` unset) to tell them apart. While
  `loading`, five skeleton rows (or the `loading` slot) show until the first items arrive, and
  Vuetify's "No data available", `empty-text` or the `empty` slot when there are none.
  `clickable-rows` puts each row in the tab order, opened by Enter or Space. `paged` adds First,
  Previous, Next and Last buttons, enabled by `has-next` and `has-previous`, with ids from
  `pager-id`, words from `pager-labels`, the `pager-start` and `pager-end` slots, and a Page size
  picker for `v-model:page-size` from `page-sizes`. Rows and cells take their look from
  attributes: `shrink` and `data-align` on cells, and `aria-selected`, `aria-disabled`,
  `data-details`, `data-tone` (with `data-tone-level` and `data-tone-filled`) and `data-depth`
  on rows. The `FrTableItemValue`, `FrTablePage`, `FrTablePagerLabels` and `FrTableRowScope`
  types.
- FrTimeline, a new component under the name FrDiary gave up: events in order down a line,
  each marked by a dot, every one on the same side, from the `item` slot. `color` and
  `status-label` (what the colour means, read out first) are each a key of the item or a
  function of it; a dot with no colour is grey. `size="small"` makes it compact. Generic over the
  items' type. The `FrTimelineItemScope` and `FrTimelineReader` types.
- FrStamp: large words at a slight tilt inside a bordered, tinted frame, like a rubber stamp,
  from `text` or the default slot. `color` is `danger` (the default), `warning`, `success` or
  `info`. With `src` and `alt` it draws that picture through FrImage (up to `width`) with the
  stamp across its middle, sized to the picture. The `FrStampColor` type.
- FrSurface: a plain, rounded background for a region of the page, its content inset by
  `padding` (`none`, `small` 16px, `medium` 24px by default, `large` 32px), 12px from the
  surface before it. `color`, `transparent`, `bordered`, `raised`, `floating` and `accent` (a
  stripe down its start edge, as on FrCard). `pinned="bottom"` keeps it at the bottom of the
  window while what holds it is on screen, such as a save bar. `label` makes it a named region.
  The `FrSurfacePadding` and `FrSurfacePinned` types.
- FrSplitter: two panes side by side, or one above the other with `direction="column"`, with a
  handle between them dragged, or moved with the arrow keys, to share out the space. `v-model` is
  the first pane's share in percent, kept between `min` and `max`; `label` names the handle,
  which is a focusable separator; `height` takes pixels or any CSS length. The
  `FrSplitterDirection` type.
- FrSidebar: a narrow aside, such as a menu or filters, beside main content that takes the rest
  of the row, the aside moving above it (or below, with `side="end"`) once the main content would
  be narrower than half the row. `aside-width`, `aside-label` (a named `<aside>` landmark),
  `sticky` (only while the two sit side by side) and `fill` (`both`, `main` or `aside`) to share
  out the height. The `FrSidebarFill` and `FrSidebarSide` types.
- FrSegmentedControl: a few options side by side in one bordered bar, the picked one filled
  primary, such as a chart's Day, Week and Month, with its label above it as every feral
  field's. One is always picked unless `clearable`, and `multiple` picks several; options are
  read through `option-label`, `option-value` and `option-disabled`, each a key or a function.
  As tall as an FrBtn, or `small` or `large`; `field-height` makes it as tall as the fields
  beside it. The `FrSegmentedControlProps`, `FrSegmentedControlSize` and
  `FrSegmentedControlSlots` types, with the readers and the `option` slot typed by `options`.
- FrScrollArea: scrolls its content within it, across when it is wider and down past
  `max-height`, or `height` when it should be that tall whatever it holds; `label` names it as a
  region and puts it in the tab order, so it can be scrolled by keyboard.
- FrProse: written instructions in plain markup (headings, paragraphs, lists, links, code, keys,
  quotes, tables and images), spaced and indented like a document, so a page writes the words
  without classes; `variant` for 16px body text, and `html` for trusted markup such as markdown
  rendered to HTML. The `FrProseVariant` type.
- FrSlider: the labelled fields' `description`, `label-icon` and `width`; labelled `ticks` read
  out by their labels, such as Two rather than 2; and the `FrSliderColor` and `FrSliderTicks`
  types.
- FrSkeleton: `rows`, stacking the shape, such as a list's; `label`, what is loading, for
  assistive technology; and the `FrSkeletonVariant` type.
- FrProgressBar: `segments`, parts of one whole side by side, such as the phases of a run, each
  as wide as its share, named for assistive technology by their labels and shares; `color`
  `contrast`, for a bar on a coloured surface; `pinned` to the `top` or `bottom` edge of its
  container; `label`; and the `FrProgressBarColor`, `FrProgressBarSegment` and
  `FrProgressBarPinned` types.
- FrOverlay: holds something over the whole window, such as a stamp or a mascot on a
  wallboard, while clicks pass through to the page. `location` centres it or puts it in a corner;
  `dimmed`, `clear-of-shell` and `fade-on-hover` shade the page, keep it clear of the app shell's
  bar and drawer, and fade it while the pointer is over it.
- FrMenu: a list of `items` to choose from, with `select`, `selected` and `id-prefix`, and
  `position`, to open at a point such as where the viewer right-clicked.
- FrFileDropZone: a labelled area to drop files on or click to choose them. It emits `add` with
  the files for the host to check and keep, and shows what the host lists in its default slot;
  `accept`, `multiple`, `prompt`, `hint`, `icon`, `error` and `disabled` shape it.
- FrDisplayScale: shows what it holds larger, for a wallboard read from across a room. Its text,
  icons and progress bars grow with the window's width; `size` is `large`, the only size so far.
- FrColorField: a labelled field for a colour, typed as hex or picked from the swatch at its
  start, which opens a picker. A picked colour is `#rrggbb` in lower case, and text that is not
  a colour fails the field's own check. It takes FrTextField's label, `required`, `rules`,
  `error`, `invalid`, `hint`, `clearable`, `size`, `width` and `id`.
- `v-fr-tooltip`: Vuetify's tooltip on any element, from its text or `{ text, location }`,
  showing nothing when there is no text. `FeralComponents` registers it; `vFrTooltip` and the
  `FrTooltipValue` and `FrTooltipLocation` types are exported.
- `useScreen()`: whether the screen is `wide` (840px and up) and the theme `dark`, and
  `setDark()`, which switches to the app's first dark or light theme without storing it.
- Formatting functions, the same in every app: `orDash`, `formatDate`, `formatDateTime`,
  `formatExactTime`, `formatRelativeTime`, `formatDuration`, `formatAge`, `truncateMiddle` and
  `formatJson`, with `PLACEHOLDER` (an em dash) for a missing value and the `FrTime` type.
- FrContainer: `fill-height`, at least as tall as the window below the app bar, its content
  centred down it, such as a sign-in form. A `max-width` keeps it fluid up to that width, so
  Vuetify's own widths never cap it first.
- FrConfirmationDialog: an FrDialog that asks one question. It has a required `title`, a
  `message` that screen readers read as its description, `auto-close`, and a `cancel` event that
  fires once whenever the user closes it without confirming.
- FrDialog: `title`, `header` and `actions-start` slots, `hide-cancel`, a `close` event, and the
  sizes `xl` and `auto`. Given an `id`, its buttons get `<id>-close`, `<id>-cancel` and
  `<id>-confirm`.
- FrCard: an `actions-start` slot for buttons on the left of the action bar.
- FrCard: `padding`, `heading-level`, `title-size="small"`, `raised`, `bordered`, `color`,
  `selectable` and `selected` (a button that can be picked, announced as pressed), `accent` (a
  stripe down its start edge), `fill`, `width` and `sticky`; the `title-end` and `header-end`
  slots; the `FrCardVariant` and `FrCardPadding` types. Cards one after another are 12px apart.
- FrInline, FrStack and FrText.
- FrImageGallery: a grid of photo thumbnails; picking one opens it whole in a dialog with its
  caption, "n of m", and Previous and Next buttons and arrow keys. Its `FrImageGalleryImage`
  type.
- FrText: `to`, which renders the app's RouterLink, so a link in a sentence navigates without
  reloading the page.
- FrCopyField: text with a button that copies it.
- FrCheckboxGroup: a labelled, wrapping row of checkboxes whose v-model is the ticked values.
- FrFieldGroup: `label-id`, `description-id` and `icon-color` props.
- Dim and High contrast themes, and a `themes` option on `createFeralVuetifyOptions` that picks
  which feral themes an app offers, in menu order.
- FrTree: `v-model` for the current item, `label` for its accessible name, `size="small"` for
  compact rows, and `FrTreeItem`, `FrTreeValue` and `FrTreeSize` types. Clicking the current
  item again keeps it, and a current item set from outside has its branches opened.
- FrTextField: a `description` under the label, a `required` mark and check ("This field is
  required"), `error` and `invalid`, `prefix`, an `action` slot beside the input, `width`, a
  `focus()` method, and the `FrTextFieldType`, `FrFieldRule` and `FrFieldSize` types. Given an
  `id`, `<id>-box` wraps the field. The input is described by the description and its messages,
  and gets `aria-invalid` and `aria-required`.
- FrTextarea: the same label, description, required mark and check, `error`, `invalid`, `width`
  and `focus()` as FrTextField.
- FrDateRangeField: a field showing a range of days, picked from a calendar or from `presets`,
  with v-model `[start, end]` as YYYY-MM-DD days. It has `min`, `max`, `clearable` and
  FrTextField's label props, and exports the `FrDateRange` and `FrDateRangePreset` types.
- FrSelect: options read through a key or a function (`option-label`, `option-description`,
  `option-disabled`), `removable-chips`, `empty-text`, `hint`, `required`, `rules`, `error`,
  `invalid`, `width`, `focus()`, and `option` and `selection` slots typed by the options. It
  exports the `FrSelectProps`, `FrOptionReader` and `FrOptionSlotScope` types. Given an `id`, its
  menu is `<id>-menu`.
- FrAutocomplete: FrSelect's props, with `option-group` for headed sections, `filter`,
  `allow-custom` (typed text that matches no option), and `has-more` with a `load-more` event and
  a `search` event for options fetched as the viewer goes. It exports `FrAutocompleteProps`.
- FrFileField: FrTextField's label props, `required`, `rules`, `error`, `invalid`, `hint`,
  `show-size`, `width` and `focus()`. It says "Choose a file" (or "Choose files") until a file is
  chosen, and shows a chosen name too long for the field ending in an ellipsis, with every name
  on hover.
- FrAccordion: `density="compact"`, for short titles that keep their height when opened, and the
  `FrAccordionDensity` type.
- FrAccordionPanel: given an `id`, its title row gets `<id>-header`. A title slot laid out in
  columns spans the row up to the expand icon.
- FrAlert: `live`, which screen readers read out as the alert appears (off makes it a note),
  `size="small"`, a `close` event, a typed `v-model`, and the `FrAlertType` and `FrAlertSize`
  types.
- FrAvatar: `alt` for its picture, `square`, `icon-size`, the colour tones (`neutral` is a soft
  grey), and the `FrAvatarColor` and `FrAvatarSize` types.
- FrFab: a floating action button, fixed in a corner of the window clear of the app bar and the
  navigation drawer, with a required `icon` and `label`, `extended`, `color`, `location` and
  `v-model`, and the `FrFabColor` and `FrFabLocation` types.
- FrBackToTop: a floating button that scrolls a long page back to its top, shown once the page
  has scrolled past `threshold` pixels, with a `label` ("Back to top").
- FrBadge: `hidden`, `pulse`, `label` for screen readers, and the `FrBadgeColor` type. Wrapping
  nothing, it sits inline.
- FrBreadcrumbs: a "Breadcrumb" nav landmark, and the `FrBreadcrumbItem` type.
- FrCheckbox: `description`, a line of help under the label; `required`, which says "This field
  is required" once it is left unticked; and `error` and `invalid`. The input gets
  `aria-invalid` and `aria-required`.
- FrChip: `size="tag"`, a 16px chip for a label such as an HTTP method; `square`; `removable`,
  whose close button is named "Remove" and the label and moves focus on to the next chip; and the
  `FrChipColor`, `FrChipVariant` and `FrChipSize` types. With an `@click` it is announced as a
  button, and a link opening in a new tab gets `rel="noopener noreferrer"`.
- FrChipGroup: `option-color` and `option-icon` for each option's colour and icon,
  `emphasize-selected`, `id-prefix`, `aria-pressed` on each chip, and the `FrChipGroupProps`,
  `FrChipGroupSize` and `FrChipGroupSlots` types, with the option readers and the `option` slot
  typed by `options`.
- FrBtn: `neutral` and `contrast` colours, `flat`, `icon-position`, `full-width`, `field-height`
  (exactly as tall as a labelled field beside it), `align="start"` (content at the start, long
  text ending in an ellipsis), a `badge` on its corner through FrBadge, and the `FrBtnColor`,
  `FrBtnVariant` and `FrBtnSize` types. An icon button with no `aria-label` warns while
  developing.
- FrIconBtn: typed `color`, `size` and `disabled`.
- FrCodeBlock: `max-height`, past which it scrolls; `label`, which names it and puts it in the
  tab order; and `copyable`, a copy button in its corner that shows and announces whether the
  copy worked.
- FrChartFrame: holds a chart that fills it at a fixed `height` and the full width; `label`
  names it as an image, and the `summary` slot gives screen readers the figures behind it.
- FrButtonGroup: related FrBtns joined into one divided bar with rounded ends, named by a required
  `label`, as tall as a lone FrBtn (or a large one with `size="large"`), and `full-width` to
  share its row evenly between the buttons.

### Changed

- FrCopyField's tooltip, shown with `tooltip` on shortened text, now opens above the text, not
  after it.
- FrDataTable's headings are bold, as FrTable's are, and its cells have 6px of padding above and
  below, so a cell whose content wraps, such as a row of chips, keeps clear of the lines between
  rows; a one-line row stays as tall as before. A select in a cell is no longer squeezed narrower
  than its chosen value.
- The text of an FrChip, or a chip of an FrChipGroup, in a hue (`red` ... `blue-grey`) and not
  filled is blended with the theme's text colour: darker in a light theme, lighter in a dark one,
  so pale hues such as amber and cyan read on a light page and dark ones such as indigo on a dark
  page. A tonal chip's tint follows it. It was the raw hue.
- FrRow's columns are 12px apart, across the row and down it, and a row is 12px below the row
  before it. They were Vuetify's 24px.
- On a phone (below 600px), FrAppShell and FrPage leave no space at the sides, so cards run to
  the edges of the window. FrPage's title is inset 24px, in line with the content of FrCards
  below it. The shell kept 32px a side and FrPage 16px.
- An FrText that is a link (`as="a"`, or `to`) is in the primary colour and always underlined.
  It used to keep the colour of the text around it, underlined only on hover.
- FrIconBtn and FrDialog's close button have FrBtn's rounded corners, not a circle.
- FrCodeBlock wraps long lines instead of scrolling sideways, in a fixed-width font at 0.8rem on
  a fainter, bordered panel. Its look moved from an inline style to CSS in Vuetify's components
  layer, so a caller's utility classes, such as `pa-2`, now win over it as `style` does.
- FrCopyField's failed state and FrDiary's Older and Newer buttons use FrBtn's colours; they
  look the same.
- FrDialog's default width grows from 500px to 560px.
- FrDialog titles and subtitles wrap instead of ending in an ellipsis.
- FrDialog's title names the dialog for screen readers through `aria-labelledby`.
- When v-model opens an FrDialog without an activator, focus goes back to the element that had it
  when the dialog closes.
- The default theme list is `['dark', 'light']`. The theme menu shows Dark before Light, and a new
  user starts in Dark. A stored theme that the app does not offer is ignored.
- FrTree rows are the standard height unless `size="small"`. They were compact. The current
  item is shown in the primary colour.
- FrAlert is the standard height unless `size="small"`. It was compact.
- FrBadge is `danger` by default, not Vuetify's primary, and a `content` of 0, `null` or `''`
  hides it.
- FrBreadcrumbs stays on one line, shrinking in a toolbar and cutting off a trail too long for
  it, and starts flush with the content beneath it. Its last item is always the current page, and
  the others match their route exactly.

### Fixed

- FrContainer's `max-width` written as a string of digits, such as `max-width="600"`, is in
  pixels, as a number is. It was passed on as it is, which CSS ignores.
- The app shell's menus, drawer and command palette use Vuetify 4's type classes. The MD2
  classes they used before have no styles in Vuetify 4.
- The clear button of FrTextField and FrDateRangeField is named "Clear" and the field's label
  for screen readers. It was named "Clear " alone, because the label sits above the field,
  where Vuetify does not see it.

## [0.6.3] and earlier

Releases before 1.0.0 were not recorded in this file. See the
[commit history](https://github.com/ErikHage/feral-vue-components/commits/master).

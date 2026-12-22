import { createApp, defineComponent, h, nextTick } from 'vue';
import {
  VAlert,
  VAutocomplete,
  VAvatar,
  VBadge,
  VBreadcrumbs,
  VBtn,
  VCard,
  VCheckbox,
  VChip,
  VChipGroup,
  VCol,
  VContainer,
  VDataTable,
  VDialog,
  VDivider,
  VExpansionPanel,
  VRow,
  VExpansionPanels,
  VFadeTransition,
  VFileInput,
  VForm,
  VIcon,
  VImg,
  VLayout,
  VList,
  VListSubheader,
  VListItem,
  VMenu,
  VProgressLinear,
  VSelect,
  VSkeletonLoader,
  VSlider,
  VSpacer,
  VProgressCircular,
  VSheet,
  VTable,
  VTabs,
  VTextarea,
  VTextField,
  VSnackbarQueue,
  VSwitch,
  VTooltip,
  VTreeview,
} from 'vuetify/components';
import {
  FrAccordion,
  FrAccordionPanel,
  FrAlert,
  FrAppFrame,
  FrAppLogo,
  FrAppNavigationDrawer,
  FrAppSettingsMenu,
  FrAppShell,
  FrAppUserMenu,
  FrAutocomplete,
  FrAvatar,
  FrBackToTop,
  FrBadge,
  FrBreadcrumbs,
  FrBtn,
  FrButtonGroup,
  FrCard,
  FrChartFrame,
  FrCheckbox,
  FrChip,
  FrChipGroup,
  FrCodeBlock,
  FrCol,
  FrCommandPalette,
  FrConfirmationDialog,
  FrContainer,
  FrDataTable,
  FrDialog,
  FrDivider,
  FrFab,
  FrFadeIn,
  FrFileField,
  FrFileDropZone,
  FrForm,
  FrIcon,
  FrIconBtn,
  FrImage,
  FrLabelsProvider,
  FrList,
  FrListHeader,
  FrListItem,
  FrMenu,
  FrPage,
  FrPageTitle,
  FrProgressBar,
  FrRow,
  FrSelect,
  FrSkeleton,
  FrSlider,
  FrSpacer,
  FrSpinner,
  FrSurface,
  FrStamp,
  FrSteps,
  FrTimeline,
  FrTable,
  FrTabs,
  FrTile,
  FrTileActions,
  FrTextarea,
  FrTextField,
  FrColorField,
  FrThemeMenu,
  FrDiary,
  FrSnackbarQueue,
  FrToggleSwitch,
  FrTooltip,
  FrTree,
  FrFieldDefaultsProvider,
  FrFieldGroup,
  FrGrid,
  FrInline,
  FrStack,
  FrDisplayScale,
  FrOverlay,
  FrProse,
  FrScrollArea,
  FrSegmentedControl,
  FrSidebar,
  FrSplitter,
  FrText,
  FrCopyField,
  FrCheckboxGroup,
  FrDateRangeField,
  FrDateField,
  FrTimeField,
} from '../../src';
import { createComponentsPlugin, FeralComponents } from '../../src/plugin';
import { mountWithVuetify } from './helpers/mount';

describe('createComponentsPlugin', () => {
  it('registers each component globally under its name', () => {
    const Dummy = defineComponent({ render: () => h('i') });
    const app = createApp({ render: () => null });

    app.use(createComponentsPlugin({ FrDummy: Dummy }));

    expect(app.component('FrDummy')).toBe(Dummy);
  });
});

describe('FeralComponents', () => {
  function mountGlobal(template: string) {
    // Only the Fr* components come from the plugin; Vuetify's are declared locally, as in an app
    return mountWithVuetify(
      defineComponent({ components: { VExpansionPanels, VLayout }, template }),
      {
        global: { plugins: [FeralComponents] },
      },
    );
  }

  it('registers FrCard globally, so <fr-card> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-card title="Global" />');

    expect(wrapper.findComponent(VCard).exists()).toBe(true);
    expect(wrapper.find('.v-card-title').text()).toBe('Global');
  });

  it('registers FrAccordionPanel globally, so <fr-accordion-panel> resolves in templates', () => {
    const wrapper = mountGlobal(
      '<v-expansion-panels><fr-accordion-panel title="Global" /></v-expansion-panels>',
    );

    expect(wrapper.findComponent(VExpansionPanel).exists()).toBe(true);
    expect(wrapper.find('.v-expansion-panel-title').text()).toBe('Global');
  });

  it('registers FrAccordion globally, so <fr-accordion> resolves in templates', () => {
    const wrapper = mountGlobal(
      '<fr-accordion><fr-accordion-panel title="Global" /></fr-accordion>',
    );

    expect(wrapper.findComponent(VExpansionPanels).classes()).toContain('rounded-lg');
    expect(wrapper.find('.v-expansion-panel-title').text()).toBe('Global');
  });

  it('registers FrAlert globally, so <fr-alert> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-alert title="Global" />');

    expect(wrapper.findComponent(VAlert).exists()).toBe(true);
    expect(wrapper.find('.v-alert-title').text()).toBe('Global');
  });

  it('registers FrAppLogo globally, so <fr-app-logo> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-app-logo :size="22" />');

    expect(wrapper.find('svg.fr-app-logo').attributes('width')).toBe('22');
  });

  it('registers FrAppNavigationDrawer globally, so <fr-app-navigation-drawer> resolves', () => {
    const wrapper = mountGlobal(
      `<v-layout>
        <fr-app-navigation-drawer
          title="Global"
          active-view="home"
          :sections="[{ items: [{ value: 'home', title: 'Home' }] }]"
        />
      </v-layout>`,
    );

    expect(wrapper.find('nav#app-nav #nav-home').attributes('aria-current')).toBe('page');
  });

  it('registers FrCommandPalette globally, so <fr-command-palette> resolves', async () => {
    const wrapper = mountGlobal(
      `<fr-command-palette open :items="[{ value: 'home', title: 'Home' }]" />`,
    );
    await nextTick();

    expect(wrapper.findComponent({ name: 'FrCommandPalette' }).exists()).toBe(true);
    expect(document.querySelector('.fr-command-palette [role="option"]')?.textContent).toContain(
      'Home',
    );
    wrapper.unmount();
  });

  it('registers FrAppShell globally, so <fr-app-shell> resolves', () => {
    const wrapper = mountGlobal(
      `<fr-app-shell
        title="Global"
        storage-prefix="global"
        active-view="home"
        :sections="[{ items: [{ value: 'home', title: 'Home' }] }]"
      >View</fr-app-shell>`,
    );

    expect(wrapper.find('.fr-app-shell #app-main').text()).toBe('View');
    wrapper.unmount();
  });

  it('registers FrAppFrame globally, so <fr-app-frame> resolves', () => {
    const wrapper = mountGlobal('<fr-app-frame title="Global">View</fr-app-frame>');

    expect(wrapper.find('.fr-app-frame #app-main').text()).toBe('View');
    wrapper.unmount();
  });

  it('registers FrAppSettingsMenu globally, so <fr-app-settings-menu> resolves', () => {
    const wrapper = mountGlobal('<fr-app-settings-menu id="settings" />');

    expect(wrapper.find('button#settings').attributes('aria-label')).toBe('Settings');
  });

  it('registers FrAppUserMenu globally, so <fr-app-user-menu> resolves', () => {
    const wrapper = mountGlobal('<fr-app-user-menu name="Ada Lovelace" />');

    expect(wrapper.find('button').attributes('aria-label')).toBe('Account: Ada Lovelace');
  });

  it('registers FrThemeMenu globally, so <fr-theme-menu> resolves', () => {
    const wrapper = mountGlobal('<fr-theme-menu model-value="dark" />');

    expect(wrapper.find('button[aria-label="Theme"] .mdi-moon-waning-crescent').exists()).toBe(
      true,
    );
  });

  it('registers FrAutocomplete globally, so <fr-autocomplete> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-autocomplete label="Global" />');

    expect(wrapper.findComponent(VAutocomplete).exists()).toBe(true);
    expect(wrapper.find('.fr-autocomplete label').text()).toBe('Global');
  });

  it('registers FrAvatar globally, so <fr-avatar> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-avatar text="EH" />');

    expect(wrapper.findComponent(VAvatar).exists()).toBe(true);
    expect(wrapper.find('.fr-avatar').text()).toBe('EH');
  });

  it('registers FrBackToTop globally, so <fr-back-to-top> resolves in templates', async () => {
    const wrapper = mountGlobal('<div><fr-back-to-top :threshold="-1" /></div>');
    await nextTick();

    expect(wrapper.find('.fr-back-to-top').attributes('aria-label')).toBe('Back to top');
  });

  it('registers FrBadge globally, so <fr-badge> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-badge :content="3">Inbox</fr-badge>');

    expect(wrapper.findComponent(VBadge).exists()).toBe(true);
    expect(wrapper.find('.fr-badge .v-badge__badge').text()).toBe('3');
  });

  it('registers FrBreadcrumbs globally, so <fr-breadcrumbs> resolves in templates', () => {
    const wrapper = mountGlobal(
      `<fr-breadcrumbs :items="[{ title: 'Home', href: '/' }, { title: 'Tomato' }]" />`,
    );

    expect(wrapper.findComponent(VBreadcrumbs).exists()).toBe(true);
    expect(wrapper.find('.fr-breadcrumbs .v-breadcrumbs-divider .mdi-chevron-right').exists()).toBe(
      true,
    );
  });

  it('registers FrBtn globally, so <fr-btn> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-btn label="Save" />');

    expect(wrapper.findComponent(VBtn).exists()).toBe(true);
    expect(wrapper.find('.fr-btn').text()).toBe('Save');
  });

  it('registers FrCheckbox globally, so <fr-checkbox> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-checkbox label="Global" />');

    expect(wrapper.findComponent(VCheckbox).exists()).toBe(true);
    expect(wrapper.find('.fr-checkbox label').text()).toBe('Global');
  });

  it('registers FrChip globally, so <fr-chip> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-chip label="Tomato" />');

    expect(wrapper.findComponent(VChip).exists()).toBe(true);
    expect(wrapper.find('.fr-chip').text()).toBe('Tomato');
  });

  it('registers FrChipGroup globally, so <fr-chip-group> resolves in templates', () => {
    const wrapper = mountGlobal(`<fr-chip-group :options="['Tall']" />`);

    expect(wrapper.findComponent(VChipGroup).exists()).toBe(true);
    expect(wrapper.find('.fr-chip-group .fr-chip').text()).toBe('Tall');
  });

  it('registers FrCodeBlock globally, so <fr-code-block> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-code-block>npm test</fr-code-block>');

    expect(wrapper.find('pre.fr-code-block').text()).toBe('npm test');
  });

  it('registers FrCol globally, so <fr-col> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-col cols="6">Global</fr-col>');

    expect(wrapper.findComponent(VCol).exists()).toBe(true);
    expect(wrapper.find('.fr-col').classes()).toContain('v-col--cols-6');
  });

  it('registers FrRow globally, so <fr-row> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-row justify="center"><fr-col>Global</fr-col></fr-row>');

    expect(wrapper.findComponent(VRow).exists()).toBe(true);
    expect(wrapper.find('.fr-row').classes()).toContain('justify-center');
  });

  it('registers FrContainer globally, so <fr-container> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-container fluid>Global</fr-container>');

    expect(wrapper.findComponent(VContainer).exists()).toBe(true);
    expect(wrapper.find('.fr-container').classes()).toContain('v-container--fluid');
  });

  it('registers FrDataTable globally, so <fr-data-table> resolves in templates', () => {
    const wrapper = mountGlobal(
      `<fr-data-table :columns="[{ label: 'Name', key: 'name' }]" :items="[{ name: 'Tomato' }]" />`,
    );

    expect(wrapper.findComponent(VDataTable).exists()).toBe(true);
    expect(wrapper.find('.fr-data-table tbody td').text()).toBe('Tomato');
  });

  it('registers FrDialog globally, so <fr-dialog> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-dialog title="Global">Body</fr-dialog>');

    expect(wrapper.findComponent(VDialog).exists()).toBe(true);
  });

  it('registers FrConfirmationDialog globally, so <fr-confirmation-dialog> resolves', () => {
    const wrapper = mountGlobal('<fr-confirmation-dialog title="Delete it?" />');

    expect(wrapper.findComponent(FrDialog).exists()).toBe(true);
  });

  it('registers FrDivider globally, so <fr-divider> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-divider>or</fr-divider>');

    expect(wrapper.findComponent(VDivider).exists()).toBe(true);
    expect(wrapper.find('.v-divider__content').text()).toBe('or');
  });

  it('registers FrFab globally, so <fr-fab> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-fab icon="mdi-plus" label="Add a plot" />');

    expect(wrapper.find('.fr-fab').attributes('aria-label')).toBe('Add a plot');
  });

  it('registers FrFadeIn globally, so <fr-fade-in> resolves in templates', () => {
    const wrapper = mountGlobal('<div><fr-fade-in><p class="body">Fading</p></fr-fade-in></div>');

    expect(wrapper.findComponent(VFadeTransition).exists()).toBe(true);
    expect(wrapper.find('.body').text()).toBe('Fading');
  });

  it('registers FrFileDropZone globally, so <fr-file-drop-zone> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-file-drop-zone id="photos" label="Global" />');

    expect(wrapper.find('.fr-file-drop-zone input#photos[type=file]').exists()).toBe(true);
  });

  it('registers FrFileField globally, so <fr-file-field> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-file-field label="Global" />');

    expect(wrapper.findComponent(VFileInput).exists()).toBe(true);
    expect(wrapper.find('.fr-file-field label').text()).toBe('Global');
  });

  it('registers FrForm globally, so <fr-form> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-form><p class="body">Fields</p></fr-form>');

    expect(wrapper.findComponent(VForm).exists()).toBe(true);
    expect(wrapper.find('form.fr-form .body').text()).toBe('Fields');
  });

  it('registers FrIcon globally, so <fr-icon> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-icon icon="mdi-sprout" />');

    expect(wrapper.findComponent(VIcon).exists()).toBe(true);
    expect(wrapper.find('.fr-icon').classes()).toContain('mdi-sprout');
  });

  it('registers FrIconBtn globally, so <fr-icon-btn> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-icon-btn icon="mdi-pencil" label="Edit" />');

    expect(wrapper.findComponent(VBtn).exists()).toBe(true);
    expect(wrapper.find('.fr-icon-btn').attributes('aria-label')).toBe('Edit');
  });

  it('registers FrImage globally, so <fr-image> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-image src="/logo.png" alt="Logo" eager />');

    expect(wrapper.findComponent(VImg).exists()).toBe(true);
    expect(wrapper.find('.fr-image img').attributes('alt')).toBe('Logo');
  });

  it('registers FrLabelsProvider globally, so <fr-labels-provider> resolves in templates', async () => {
    const wrapper = mountGlobal(
      '<div><fr-labels-provider :labels="{ backToTop: \'Nach oben\' }"><fr-back-to-top :threshold="-1" /></fr-labels-provider></div>',
    );
    await nextTick();

    expect(wrapper.find('.fr-back-to-top').attributes('aria-label')).toBe('Nach oben');
  });

  it('registers FrList globally, so <fr-list> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-list><fr-list-item title="Tomato" /></fr-list>');

    expect(wrapper.findComponent(VList).exists()).toBe(true);
    expect(wrapper.find('.fr-list .v-list-item-title').text()).toBe('Tomato');
  });

  it('registers FrListHeader globally, so <fr-list-header> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-list-header>Herbs</fr-list-header>');

    expect(wrapper.findComponent(VListSubheader).exists()).toBe(true);
    expect(wrapper.find('.fr-list-header').text()).toBe('Herbs');
  });

  it('registers FrListItem globally, so <fr-list-item> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-list-item title="Basil" />');

    expect(wrapper.findComponent(VListItem).exists()).toBe(true);
    expect(wrapper.find('.fr-list-item .v-list-item-title').text()).toBe('Basil');
  });

  it('registers FrMenu globally, so <fr-menu> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-menu><p class="body">Edit</p></fr-menu>');

    expect(wrapper.findComponent(VMenu).exists()).toBe(true);
  });

  it('registers FrPage globally, so <fr-page> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-page title="Global">Content</fr-page>');

    expect(wrapper.findComponent(VContainer).exists()).toBe(true);
    expect(wrapper.find('.fr-page h1').text()).toBe('Global');
  });

  it('registers FrPageTitle globally, so <fr-page-title> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-page-title title="Global" />');

    expect(wrapper.find('.fr-page-title h1').text()).toBe('Global');
  });

  it('registers FrProgressBar globally, so <fr-progress-bar> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-progress-bar :value="40" />');

    expect(wrapper.findComponent(VProgressLinear).exists()).toBe(true);
    expect(wrapper.find('.fr-progress-bar').attributes('aria-valuenow')).toBe('40');
  });

  it('registers FrSelect globally, so <fr-select> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-select label="Global" />');

    expect(wrapper.findComponent(VSelect).exists()).toBe(true);
    expect(wrapper.find('.fr-select label').text()).toBe('Global');
  });

  it('registers FrSkeleton globally, so <fr-skeleton> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-skeleton variant="heading" />');

    expect(wrapper.findComponent(VSkeletonLoader).exists()).toBe(true);
    expect(wrapper.find('.fr-skeleton .v-skeleton-loader__heading').exists()).toBe(true);
  });

  it('registers FrSlider globally, so <fr-slider> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-slider label="Global" />');

    expect(wrapper.findComponent(VSlider).exists()).toBe(true);
    expect(wrapper.find('.fr-slider label').text()).toBe('Global');
  });

  it('registers FrSpacer globally, so <fr-spacer> resolves in templates', () => {
    const wrapper = mountGlobal('<div class="d-flex"><fr-spacer /></div>');

    expect(wrapper.findComponent(VSpacer).exists()).toBe(true);
    expect(wrapper.find('.d-flex > .fr-spacer.v-spacer').exists()).toBe(true);
  });

  it('registers FrSpinner globally, so <fr-spinner> resolves in templates, spinning', () => {
    const wrapper = mountGlobal('<fr-spinner color="primary" />');

    expect(wrapper.findComponent(VProgressCircular).exists()).toBe(true);
    expect(wrapper.find('.fr-spinner.v-progress-circular--indeterminate').exists()).toBe(true);
  });

  it('registers FrSurface globally, so <fr-surface> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-surface padding="small" label="Filters">Global</fr-surface>');

    expect(wrapper.findComponent(VSheet).exists()).toBe(true);
    expect(wrapper.find('.fr-surface.pa-4.rounded-lg[role="region"]').text()).toBe('Global');
  });

  it('registers FrStamp globally, so <fr-stamp> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-stamp text="Embargo" color="warning" />');

    expect(wrapper.find('span.fr-stamp.fr-stamp__mark--warning').text()).toBe('Embargo');
  });

  it('registers FrSteps globally, so <fr-steps> resolves in templates', () => {
    const wrapper = mountGlobal(`<fr-steps :steps="['Order', 'Ship']" model-value="Ship" />`);

    expect(wrapper.find('.fr-steps [aria-current="step"]').text()).toContain('Ship');
  });

  it('registers FrTable globally, so <fr-table> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-table><tbody><tr><td>Global</td></tr></tbody></fr-table>');

    expect(wrapper.findComponent(VTable).exists()).toBe(true);
    expect(wrapper.find('.fr-table table td').text()).toBe('Global');
  });

  it('registers FrTabs globally, so <fr-tabs> resolves in templates', () => {
    const wrapper = mountGlobal(`<fr-tabs :options="['Details', 'History']" />`);

    expect(wrapper.findComponent(VTabs).exists()).toBe(true);
    expect(wrapper.findAll('.fr-tabs .v-tab').map((tab) => tab.text())).toEqual([
      'Details',
      'History',
    ]);
  });

  it('registers FrTile globally, so <fr-tile> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-tile color="success" status-label="Passed">Global</fr-tile>');

    expect(wrapper.find('.fr-tile.bg-success .d-sr-only').text()).toBe('Passed');
  });

  it('registers FrTileActions globally, so <fr-tile-actions> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-tile-actions shown>Global</fr-tile-actions>');

    expect(wrapper.find('span.fr-tile-actions').text()).toBe('Global');
  });

  it('registers FrTextField globally, so <fr-text-field> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-text-field label="Global" />');

    expect(wrapper.findComponent(VTextField).exists()).toBe(true);
    expect(wrapper.find('.fr-text-field label').text()).toBe('Global');
  });

  it('registers FrColorField globally, so <fr-color-field> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-color-field id="hue" label="Global" />');

    expect(wrapper.findComponent(VTextField).exists()).toBe(true);
    expect(wrapper.find('.fr-color-field #hue-swatch').exists()).toBe(true);
  });

  it('registers FrTextarea globally, so <fr-textarea> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-textarea label="Global" />');

    expect(wrapper.findComponent(VTextarea).exists()).toBe(true);
    expect(wrapper.find('.fr-textarea textarea').exists()).toBe(true);
  });

  it('registers FrDiary globally, so <fr-diary> resolves in templates', () => {
    const wrapper = mountGlobal(`<fr-diary :records="['2026-05-01']" :date-of="(day) => day" />`);

    expect(wrapper.find('.fr-diary h2').text()).toBe('2026-05-01');
  });

  it('registers FrSnackbarQueue globally, so <fr-snackbar-queue> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-snackbar-queue :model-value="[]" />');

    expect(wrapper.findComponent(VSnackbarQueue).props('closable')).toBe(true);
  });

  it('registers FrToggleSwitch globally, so <fr-toggle-switch> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-toggle-switch label="Global" />');

    expect(wrapper.findComponent(VSwitch).exists()).toBe(true);
    expect(wrapper.find('.fr-toggle-switch label').text()).toBe('Global');
  });

  it('registers FrTooltip globally, so <fr-tooltip> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-tooltip text="Global" location="top" />');

    expect(wrapper.findComponent(VTooltip).props()).toMatchObject({
      text: 'Global',
      location: 'top',
    });
  });

  it('registers FrTimeline globally, so <fr-timeline> resolves in templates', () => {
    const wrapper = mountGlobal(
      '<fr-timeline :items="[\'Sowed\', \'Picked\']"><template #item="{ item }">{{ item }}</template></fr-timeline>',
    );

    expect(wrapper.findAll('.fr-timeline [role="listitem"]').map((row) => row.text())).toEqual([
      'Sowed',
      'Picked',
    ]);
  });

  it('registers FrTree globally, so <fr-tree> resolves in templates', () => {
    const wrapper = mountGlobal(`<fr-tree :items="[{ id: 1, title: 'Global' }]" />`);

    expect(wrapper.findComponent(VTreeview).exists()).toBe(true);
    expect(wrapper.find('.fr-tree .v-list-item-title').text()).toBe('Global');
  });

  it('registers FrFieldDefaultsProvider globally, so <fr-field-defaults-provider> resolves', () => {
    const wrapper = mountGlobal(
      '<fr-field-defaults-provider label-position="inside"><fr-text-field label="Global" /></fr-field-defaults-provider>',
    );

    expect(wrapper.find('.v-field label.v-field-label').text()).toBe('Global');
  });

  it('registers FrFieldGroup globally, so <fr-field-group> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-field-group label="Global"><input /></fr-field-group>');

    expect(wrapper.find('.field-group > label').text()).toBe('Global');
  });

  it('registers FrGrid globally, so <fr-grid> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-grid gap="small"><div class="cell">Global</div></fr-grid>');

    expect(wrapper.find('.fr-grid.ga-1 > .cell').text()).toBe('Global');
  });

  it('registers FrInline globally, so <fr-inline> resolves in templates', () => {
    const wrapper = mountGlobal(
      '<fr-inline gap="small"><div class="cell">Global</div></fr-inline>',
    );

    expect(wrapper.find('.fr-inline.ga-1 > .cell').text()).toBe('Global');
  });

  it('registers FrDisplayScale globally, so <fr-display-scale> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-display-scale><p class="body">Big</p></fr-display-scale>');

    expect(wrapper.find('.fr-display-scale.fr-display-scale--large > .body').text()).toBe('Big');
  });

  it('registers FrOverlay globally, so <fr-overlay> resolves in templates', () => {
    const wrapper = mountGlobal(
      '<fr-overlay location="top-end"><p class="stamp">Paid</p></fr-overlay>',
    );

    expect(wrapper.find('.fr-overlay.fr-overlay--top-end > .stamp').text()).toBe('Paid');
  });

  it('registers FrProse globally, so <fr-prose> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-prose><p class="step">Dig</p></fr-prose>');

    expect(wrapper.find('.fr-prose.text-body-medium > .step').text()).toBe('Dig');
  });

  it('registers FrScrollArea globally, so <fr-scroll-area> resolves in templates', () => {
    const wrapper = mountGlobal(
      '<fr-scroll-area label="Log"><p class="line">Ok</p></fr-scroll-area>',
    );

    expect(wrapper.find('.fr-scroll-area[role="region"] > .line').text()).toBe('Ok');
  });

  it('registers FrSegmentedControl globally, so <fr-segmented-control> resolves in templates', () => {
    const wrapper = mountGlobal(
      '<fr-segmented-control label="Range" :options="[\'Day\', \'Week\']" />',
    );

    expect(wrapper.find('.fr-segmented-control [role="group"]').text()).toBe('DayWeek');
  });

  it('registers FrSidebar globally, so <fr-sidebar> resolves in templates', () => {
    const wrapper = mountGlobal(
      '<fr-sidebar aside-label="Menu"><template #aside>Menu</template>Global</fr-sidebar>',
    );

    expect(wrapper.find('.fr-sidebar > aside.fr-sidebar__aside').text()).toBe('Menu');
    expect(wrapper.find('.fr-sidebar > .fr-sidebar__main').text()).toBe('Global');
  });

  it('registers FrSplitter globally, so <fr-splitter> resolves in templates', () => {
    const wrapper = mountGlobal(
      '<fr-splitter label="Log"><template #first>A</template><template #second>B</template></fr-splitter>',
    );

    expect(wrapper.find('.fr-splitter > [role="separator"]').attributes('aria-label')).toBe('Log');
    expect(wrapper.findAll('.fr-splitter__pane').map((pane) => pane.text())).toEqual(['A', 'B']);
  });

  it('registers FrStack globally, so <fr-stack> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-stack gap="small"><div class="cell">Global</div></fr-stack>');

    expect(wrapper.find('.fr-stack.ga-1 > .cell').text()).toBe('Global');
  });

  it('registers FrText globally, so <fr-text> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-text variant="caption">Global</fr-text>');

    expect(wrapper.find('span.fr-text.text-body-small').text()).toBe('Global');
  });

  it('registers FrCopyField globally, so <fr-copy-field> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-copy-field text="Global" />');

    expect(wrapper.find('.fr-copy-field .fr-copy-field__text').text()).toBe('Global');
  });

  it('registers FrCheckboxGroup globally, so <fr-checkbox-group> resolves in templates', () => {
    const wrapper = mountGlobal(`<fr-checkbox-group label="Global" :options="['Basil']" />`);

    expect(wrapper.find('.fr-checkbox-group [role="group"] label').text()).toBe('Basil');
  });

  it('registers FrDateRangeField globally, so <fr-date-range-field> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-date-range-field label="Global" />');

    expect(wrapper.find('.fr-date-range-field label').text()).toBe('Global');
  });

  it('registers FrDateField globally, so <fr-date-field> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-date-field label="Global" />');

    expect(wrapper.find('.fr-date-field label').text()).toBe('Global');
  });

  it('registers FrTimeField globally, so <fr-time-field> resolves in templates', () => {
    const wrapper = mountGlobal('<fr-time-field label="Global" />');

    expect(wrapper.find('.fr-time-field label').text()).toBe('Global');
  });

  it.each([
    ['FrAccordion', FrAccordion],
    ['FrAccordionPanel', FrAccordionPanel],
    ['FrAlert', FrAlert],
    ['FrAppFrame', FrAppFrame],
    ['FrAppLogo', FrAppLogo],
    ['FrAppNavigationDrawer', FrAppNavigationDrawer],
    ['FrAppSettingsMenu', FrAppSettingsMenu],
    ['FrAppShell', FrAppShell],
    ['FrAppUserMenu', FrAppUserMenu],
    ['FrAutocomplete', FrAutocomplete],
    ['FrAvatar', FrAvatar],
    ['FrBackToTop', FrBackToTop],
    ['FrBadge', FrBadge],
    ['FrBreadcrumbs', FrBreadcrumbs],
    ['FrBtn', FrBtn],
    ['FrButtonGroup', FrButtonGroup],
    ['FrCard', FrCard],
    ['FrChartFrame', FrChartFrame],
    ['FrCheckbox', FrCheckbox],
    ['FrChip', FrChip],
    ['FrChipGroup', FrChipGroup],
    ['FrCodeBlock', FrCodeBlock],
    ['FrCol', FrCol],
    ['FrCommandPalette', FrCommandPalette],
    ['FrConfirmationDialog', FrConfirmationDialog],
    ['FrContainer', FrContainer],
    ['FrDataTable', FrDataTable],
    ['FrDialog', FrDialog],
    ['FrDivider', FrDivider],
    ['FrFab', FrFab],
    ['FrFadeIn', FrFadeIn],
    ['FrFileField', FrFileField],
    ['FrFileDropZone', FrFileDropZone],
    ['FrForm', FrForm],
    ['FrIcon', FrIcon],
    ['FrIconBtn', FrIconBtn],
    ['FrImage', FrImage],
    ['FrLabelsProvider', FrLabelsProvider],
    ['FrList', FrList],
    ['FrListHeader', FrListHeader],
    ['FrListItem', FrListItem],
    ['FrMenu', FrMenu],
    ['FrPage', FrPage],
    ['FrPageTitle', FrPageTitle],
    ['FrProgressBar', FrProgressBar],
    ['FrRow', FrRow],
    ['FrSelect', FrSelect],
    ['FrSkeleton', FrSkeleton],
    ['FrSlider', FrSlider],
    ['FrSpacer', FrSpacer],
    ['FrSpinner', FrSpinner],
    ['FrSurface', FrSurface],
    ['FrStamp', FrStamp],
    ['FrSteps', FrSteps],
    ['FrTimeline', FrTimeline],
    ['FrTable', FrTable],
    ['FrTabs', FrTabs],
    ['FrTile', FrTile],
    ['FrTileActions', FrTileActions],
    ['FrTextarea', FrTextarea],
    ['FrTextField', FrTextField],
    ['FrColorField', FrColorField],
    ['FrThemeMenu', FrThemeMenu],
    ['FrDiary', FrDiary],
    ['FrSnackbarQueue', FrSnackbarQueue],
    ['FrToggleSwitch', FrToggleSwitch],
    ['FrTooltip', FrTooltip],
    ['FrTree', FrTree],
    ['FrFieldDefaultsProvider', FrFieldDefaultsProvider],
    ['FrFieldGroup', FrFieldGroup],
    ['FrGrid', FrGrid],
    ['FrInline', FrInline],
    ['FrStack', FrStack],
    ['FrDisplayScale', FrDisplayScale],
    ['FrOverlay', FrOverlay],
    ['FrProse', FrProse],
    ['FrScrollArea', FrScrollArea],
    ['FrSegmentedControl', FrSegmentedControl],
    ['FrSidebar', FrSidebar],
    ['FrSplitter', FrSplitter],
    ['FrText', FrText],
    ['FrCopyField', FrCopyField],
    ['FrCheckboxGroup', FrCheckboxGroup],
    ['FrDateRangeField', FrDateRangeField],
    ['FrDateField', FrDateField],
    ['FrTimeField', FrTimeField],
  ])('registers it under the name %s', (name, component) => {
    const app = createApp({ render: () => null }).use(FeralComponents);

    expect(app.component(name)).toBe(component);
  });
});

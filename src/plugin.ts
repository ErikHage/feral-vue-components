import { type App, type Component, computed, type Directive, type Plugin } from 'vue';
import { FrAccordion } from './components/FrAccordion';
import { FrAccordionPanel } from './components/FrAccordionPanel';
import { FrAlert } from './components/FrAlert';
import { FrAppFrame } from './components/FrAppFrame';
import { FrAppLogo } from './components/FrAppLogo';
import { FrAppNavigationDrawer } from './components/FrAppNavigationDrawer';
import { FrAppSettingsMenu } from './components/FrAppSettingsMenu';
import { FrAppShell } from './components/FrAppShell';
import { FrAppUserMenu } from './components/FrAppUserMenu';
import { FrAutocomplete } from './components/FrAutocomplete';
import { FrAvatar } from './components/FrAvatar';
import { FrBackToTop } from './components/FrBackToTop';
import { FrBadge } from './components/FrBadge';
import { FrBreadcrumbs } from './components/FrBreadcrumbs';
import { FrBtn } from './components/FrBtn';
import { FrButtonGroup } from './components/FrButtonGroup';
import { FrCard } from './components/FrCard';
import { FrChartFrame } from './components/FrChartFrame';
import { FrCheckbox } from './components/FrCheckbox';
import { FrChip } from './components/FrChip';
import { FrChipGroup } from './components/FrChipGroup';
import { FrCodeBlock } from './components/FrCodeBlock';
import { FrCol } from './components/FrCol';
import { FrCommandPalette } from './components/FrCommandPalette';
import { FrConfirmationDialog } from './components/FrConfirmationDialog';
import { FrContainer } from './components/FrContainer';
import { FrDataTable } from './components/FrDataTable';
import { FrDialog } from './components/FrDialog';
import { FrDiary } from './components/FrDiary';
import { FrDivider } from './components/FrDivider';
import { FrFab } from './components/FrFab';
import { FrFadeIn } from './components/FrFadeIn';
import { FrFileField } from './components/FrFileField';
import { FrFileDropZone } from './components/FrFileDropZone';
import { FrForm } from './components/FrForm';
import { FrIcon } from './components/FrIcon';
import { FrIconBtn } from './components/FrIconBtn';
import { FrImage } from './components/FrImage';
import { FrImageGallery } from './components/FrImageGallery';
import { FrLabelsProvider } from './components/FrLabelsProvider';
import { FrList } from './components/FrList';
import { FrListHeader } from './components/FrListHeader';
import { FrListItem } from './components/FrListItem';
import { FrMenu } from './components/FrMenu';
import { FrPage } from './components/FrPage';
import { FrPageTitle } from './components/FrPageTitle';
import { FrProgressBar } from './components/FrProgressBar';
import { FrRow } from './components/FrRow';
import { FrSelect } from './components/FrSelect';
import { FrSkeleton } from './components/FrSkeleton';
import { FrSlider } from './components/FrSlider';
import { FrSpacer } from './components/FrSpacer';
import { FrSpinner } from './components/FrSpinner';
import { FrSurface } from './components/FrSurface';
import { FrStamp } from './components/FrStamp';
import { FrSteps } from './components/FrSteps';
import { FrTimeline } from './components/FrTimeline';
import { FrTable } from './components/FrTable';
import { FrTabs } from './components/FrTabs';
import { FrTile } from './components/FrTile';
import { FrTileActions } from './components/FrTileActions';
import { FrTextarea } from './components/FrTextarea';
import { FrTextField } from './components/FrTextField';
import { FrColorField } from './components/FrColorField';
import { FrThemeMenu } from './components/FrThemeMenu';
import { FrSnackbarQueue } from './components/FrSnackbarQueue';
import { FrToggleSwitch } from './components/FrToggleSwitch';
import { FrTooltip } from './components/FrTooltip';
import { FrTree } from './components/FrTree';
import { FrFieldDefaultsProvider } from './components/FrFieldDefaultsProvider';
import { FrFieldGroup } from './components/FrFieldGroup';
import { FrGrid } from './components/FrGrid';
import { FrInline } from './components/FrInline';
import { FrStack } from './components/FrStack';
import { FrDisplayScale } from './components/FrDisplayScale';
import { FrOverlay } from './components/FrOverlay';
import { FrProse } from './components/FrProse';
import { FrScrollArea } from './components/FrScrollArea';
import { FrSegmentedControl } from './components/FrSegmentedControl';
import { FrSidebar } from './components/FrSidebar';
import { FrSplitter } from './components/FrSplitter';
import { FrText } from './components/FrText';
import { FrCopyField } from './components/FrCopyField';
import { FrCheckboxGroup } from './components/FrCheckboxGroup';
import { FrDateRangeField } from './components/FrDateRangeField';
import { FrDateField } from './components/FrDateField';
import { FrTimeField } from './components/FrTimeField';
import { FR_FIELD_DEFAULTS, type FrFieldDefaults } from './utils/field-defaults';
import { vFrTooltip } from './utils/tooltip-directive';

export function createComponentsPlugin(
  components: Record<string, Component>,
  directives: Record<string, Directive> = {},
): Plugin {
  return {
    install(app) {
      for (const [name, component] of Object.entries(components)) {
        app.component(name, component);
      }
      for (const [name, directive] of Object.entries(directives)) {
        app.directive(name, directive);
      }
    },
  };
}

/** What FeralComponents takes: the app-wide defaults */
export type FeralComponentsOptions = FrFieldDefaults;

const registerAll = createComponentsPlugin(
  {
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
    FrDiary,
    FrDivider,
    FrFab,
    FrFadeIn,
    FrFileField,
    FrFileDropZone,
    FrForm,
    FrIcon,
    FrIconBtn,
    FrImage,
    FrImageGallery,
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
  },
  { 'fr-tooltip': vFrTooltip as Directive },
);

/**
 * Registers every Fr* component globally, so `<fr-card>` works in any template without an
 * import, and the `v-fr-tooltip` directive. Named imports work without it. Its options are the
 * app-wide defaults, such as `{ labelPosition: 'inside' }` to put field labels inside the fields;
 * an FrFieldDefaultsProvider changes them for part of a page
 */
export const FeralComponents: Plugin<[FeralComponentsOptions?]> = {
  install(app: App, options: FeralComponentsOptions = {}) {
    app.use(registerAll);
    const defaults = { labelPosition: options.labelPosition };
    app.provide(
      FR_FIELD_DEFAULTS,
      computed(() => defaults),
    );
  },
};

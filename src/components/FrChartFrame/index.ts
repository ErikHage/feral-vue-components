import FrChartFrameComponent from './FrChartFrame.vue';

/**
 * Holds a chart that fills its parent, such as Chart.js with `maintainAspectRatio` off, at a
 * fixed `height` and the full width. `label` names it as an image for those who cannot see it;
 * the `summary` slot holds the figures behind it, read out after the label
 */
export const FrChartFrame = FrChartFrameComponent;

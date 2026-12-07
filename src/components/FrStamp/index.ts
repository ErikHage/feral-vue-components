import FrStampComponent from './FrStamp.vue';

export type { FrStampColor } from './types';

/**
 * Large words set at a slight tilt inside a bordered, tinted frame, like a rubber stamp, such as
 * EMBARGO across a wallboard. The words come from `text` or the default slot; `color` is danger
 * (the default), warning, success or info. Given `src` and `alt`, it draws that picture (an
 * `FrImage`, up to `width`) with the stamp across its middle, sized to the picture
 */
export const FrStamp = FrStampComponent;

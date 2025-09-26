import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const SCREEN_WIDTH = 430;
const ratio = SCREEN_WIDTH / width;

export const ScalingFactor = ratio > 1 ? 1 : ratio;

export const normalizeFont = (size: number) => {
  return size * ScalingFactor;
};

export const normalizeSpacing = (size: number) => {
  return size * ScalingFactor;
};

export const normalizeDimension = (size: number) => {
  return size * ScalingFactor;
};

export const fontSizes = {
  extraSmall: normalizeFont(10),
  small: normalizeFont(12),
  normal: normalizeFont(14),
  medium: normalizeFont(16),
  big: normalizeFont(18),
  extraBig: normalizeFont(20),
  doubleExtraBig: normalizeFont(29),
};

export const { width: viewportWidth, height: viewportHeight } =
  Dimensions.get('window');

export const FONT_SIZES = {
  small: fontSizes.small,
  medium: fontSizes.normal,
  large: fontSizes.medium,
  xlarge: fontSizes.extraBig,
};

export const FONT_WEIGHTS = {
  normal: '400',
  semibold: '600',
  bold: 'bold',
} as const;

export const FONT_FAMILIES = {
  monospace: 'monospace',
  default: 'monospace',
} as const;

export const SPACING = {
  xs: normalizeSpacing(4),
  sm: normalizeSpacing(6),
  md: normalizeSpacing(8),
  lg: normalizeSpacing(12),
  xl: normalizeSpacing(16),
  xxl: normalizeSpacing(20),
  xxxl: normalizeSpacing(24),
  huge: normalizeSpacing(32),
  massive: normalizeSpacing(60),
};

export const DIMENSIONS = {
  recordButton: normalizeDimension(80),
  recordButtonInner: normalizeDimension(60),
  recordButtonInnerSmall: normalizeDimension(30),
  dot: normalizeDimension(8),
  borderRadius: {
    sm: normalizeDimension(4),
    md: normalizeDimension(8),
    lg: normalizeDimension(15),
    xl: normalizeDimension(20),
    xxl: normalizeDimension(30),
    circle: normalizeDimension(40),
  },
};

export const colors = {
  primary: '#0F7A55',
  primaryDark: '#0B5C41',
  primarySoft: '#E2F0E9',
  accent: '#E8722C',
  accentSoft: '#FAE8DB',
  bg: '#F5F4EF',
  card: '#FFFFFF',
  text: '#191C1A',
  textMuted: '#6B7066',
  textFaint: '#9BA094',
  border: '#E8E7DF',
  borderStrong: '#D8D7CD',
  danger: '#D4453F',
  warning: '#E09F1F',
  star: '#E8A013',
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(0,0,0,0.45)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
};

export const font = {
  size: {
    xs: 12,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 26,
    huge: 32,
  },
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    heavy: '800' as const,
  },
};

export const shadow = {
  card: {
    shadowColor: '#1A1D29',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  soft: {
    shadowColor: '#1A1D29',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
};

const colors = {
  background: '#F5F4F2',
  card: '#FFFFFF',
  textPrimary: '#1C1C1C',
  textSecondary: '#6B6B6B',
  border: '#E6E1DA',
  accent: '#2E7D6B',
  accentSoft: '#DCEEE9',
  warning: '#E09F3E',
  danger: '#D64545',
  success: '#2E7D6B',
  chip: '#F0EEEB',
  surface: '#FAF9F7',
  outline: '#D9D4CD',
};

const spacing = {
  xxs: 4,
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 48,
};

const radius = {
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
  pill: 999,
};

const typography = {
  fonts: {
    heading: 'Sora_600SemiBold',
    headingBold: 'Sora_700Bold',
    body: 'Manrope_400Regular',
    bodyMedium: 'Manrope_500Medium',
    bodySemi: 'Manrope_600SemiBold',
  },
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 24,
    display: 30,
    hero: 36,
  },
  lineHeights: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 28,
    xl: 32,
    display: 38,
  },
};

const shadows = {
  sm: {
    shadowColor: '#0D0D0D',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  md: {
    shadowColor: '#0D0D0D',
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  lg: {
    shadowColor: '#0D0D0D',
    shadowOpacity: 0.14,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 6,
  },
};

export { colors, spacing, radius, typography, shadows };

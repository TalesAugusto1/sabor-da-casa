import { useColorScheme } from 'react-native';

export const Colors = {
  light: {
    primary: '#E63946',
    primaryDark: '#C5303D',
    secondary: '#F77F00',
    background: '#FFFFFF',
    surface: '#F8F9FA',
    card: '#FFFFFF',
    text: '#1A1A1A',
    textSecondary: '#6C757D',
    border: '#DEE2E6',
    success: '#38A169',
    error: '#E53E3E',
    warning: '#DD6B20',
    overlay: 'rgba(0, 0, 0, 0.5)',
  },
  dark: {
    primary: '#E63946',
    primaryDark: '#C5303D',
    secondary: '#F77F00',
    background: '#121212',
    surface: '#1E1E1E',
    card: '#2A2A2A',
    text: '#FFFFFF',
    textSecondary: '#B0B0B0',
    border: '#3A3A3A',
    success: '#48BB78',
    error: '#FC8181',
    warning: '#ED8936',
    overlay: 'rgba(0, 0, 0, 0.7)',
  },
};

export const useTheme = () => {
  const scheme = useColorScheme();
  return {
    colors: scheme === 'dark' ? Colors.dark : Colors.light,
    isDark: scheme === 'dark',
  };
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 999,
};

export const Typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  bodyBold: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  caption: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  captionBold: {
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 20,
  },
  small: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
};

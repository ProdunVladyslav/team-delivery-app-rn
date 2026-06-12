import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#111111',
    background: '#F7F7FA',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#E8E9EE',
    textSecondary: '#6B7080',
    accent: '#4F7CFF',
    accentLight: '#E8EEFF',
    danger: '#FF4D4F',
    dangerLight: '#FFE8E8',
    success: '#22C55E',
    border: '#E2E4EA',
    card: '#FFFFFF',
    inputBg: '#F0F1F5',
    overlay: 'rgba(0,0,0,0.35)',
  },
  dark: {
    text: '#F0F0F5',
    background: '#0D0D12',
    backgroundElement: '#1A1A22',
    backgroundSelected: '#282832',
    textSecondary: '#8B8FA0',
    accent: '#6B93FF',
    accentLight: '#1E2640',
    danger: '#FF6B6B',
    dangerLight: '#331A1A',
    success: '#34D399',
    border: '#2A2A35',
    card: '#16161E',
    inputBg: '#1E1E28',
    overlay: 'rgba(0,0,0,0.6)',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

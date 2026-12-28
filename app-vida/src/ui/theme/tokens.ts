import { Platform } from 'react-native';

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 22, xxl: 28 } as const;
export const radius = { sm: 8, md: 12, lg: 14, pill: 999 } as const;
export const font = {
  title: 26,
  body: 15,
  small: 12.5,
  section: 13,
  mono: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'ui-monospace, Menlo, monospace' }),
} as const;
export const touch = 44;

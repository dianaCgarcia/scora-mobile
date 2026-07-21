export const logoSizes = {
  small: 48,
  medium: 72,
  large: 120,
  xlarge: 180,
} as const;

export type LogoSize = keyof typeof logoSizes;
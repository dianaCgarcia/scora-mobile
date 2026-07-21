import LogoLight from '../assets/logos/logo-light.svg';

export const branding = {
  variants: {
    default: LogoLight,
  },
} as const;

export type BrandingVariant = keyof typeof branding.variants;
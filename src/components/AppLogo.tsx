import React from 'react';
import { Text } from 'react-native';

import { branding, BrandingVariant } from '../config/branding';
import { APP_NAME } from '../config/app';
import { colors, typography, logoSizes, LogoSize } from '../theme';

interface AppLogoProps {
  variant?: BrandingVariant;
  size?: LogoSize;
}

export function AppLogo({
  variant = 'default',
  size = 'medium',
}: AppLogoProps) {
  const Logo = branding.variants[variant];
  const dimension = logoSizes[size];

  if (Logo) {
    return (
      <Logo
        width={dimension}
        height={dimension}
      />
    );
  }

  return (
    <Text
      style={{
        color: colors.primary,
        fontSize: typography.title,
        fontWeight: '700',
      }}
    >
      {APP_NAME}
    </Text>
  );
}
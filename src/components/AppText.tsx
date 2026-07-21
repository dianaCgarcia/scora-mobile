import React from 'react'
import {
  Text,
  StyleSheet,
  type StyleProp,
  type TextStyle,
} from 'react-native'

import {
  colors,
  typography,
} from '../theme'

type Variant =
  | 'headline'
  | 'title'
  | 'subtitle'
  | 'body'
  | 'bodySmall'
  | 'label'

type AppTextProps = {
  children: React.ReactNode
  variant?: Variant
  color?: string
  align?: 'left' | 'center' | 'right'
  style?: StyleProp<TextStyle>
}

const variantStyles: Record<Variant, TextStyle> = {
  headline: {
    fontSize: typography.headline,
    fontWeight: '700',
  },

  title: {
    fontSize: typography.title,
    fontWeight: '700',
  },

  subtitle: {
    fontSize: typography.subtitle,
    fontWeight: '600',
  },

  body: {
    fontSize: typography.body,
    fontWeight: '400',
  },

  bodySmall: {
    fontSize: typography.bodySmall,
    fontWeight: '400',
  },

  label: {
    fontSize: typography.label,
    fontWeight: '500',
  },
}

export function AppText({
  children,
  variant = 'body',
  color = colors.text,
  align = 'left',
  style,
}: AppTextProps) {
  return (
    <Text
      style={[
        styles.base,
        variantStyles[variant],
        {
          color,
          textAlign: align,
        },
        style,
      ]}
    >
      {children}
    </Text>
  )
}

const styles = StyleSheet.create({
  base: {
    color: colors.text,
  },
})
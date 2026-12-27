import type { ReactNode } from 'react'
import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native'

import { colors, radius, shadows, spacing } from '../theme'

type AppCardProps = {
  children: ReactNode
  onPress?: () => void
  accessibilityLabel?: string
  padding?: boolean
  style?: StyleProp<ViewStyle>
}

export function AppCard({
  children,
  onPress,
  accessibilityLabel,
  padding = true,
  style,
}: AppCardProps) {
  const cardStyle = [styles.card, padding && styles.padding, style]

  if (!onPress) {
    return <View style={cardStyle}>{children}</View>
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [cardStyle, pressed && styles.pressed]}
    >
      {children}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  padding: {
    padding: spacing.md,
  },
  pressed: {
    borderColor: colors.primaryBorder,
    backgroundColor: colors.background,
  },
})

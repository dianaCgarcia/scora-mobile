import React from 'react'
import { StyleSheet, View, type StyleProp, type ViewStyle, } from 'react-native'
import { colors, radius, spacing, } from '../theme'

type AppCardProps = {
  children: React.ReactNode
  style?: StyleProp<ViewStyle>
  padding?: boolean
}

export function AppCard({
  children,
  style,
  padding = true,
}: AppCardProps) {
  const cardStyle: StyleProp<ViewStyle> = [
    styles.card,
    padding && styles.padding,
    style,
  ]

  return (
    <View style={cardStyle}>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,

    borderRadius: radius.lg,

    borderWidth: 1,
    borderColor: colors.border,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,

    elevation: 4,
  },

  padding: {
    padding: spacing.md,
  },
})
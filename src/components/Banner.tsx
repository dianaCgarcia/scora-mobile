import type { ComponentProps } from 'react'
import { StyleSheet, View } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'

import { colors, radius, spacing } from '../theme'
import { AppText } from './AppText'

type BannerProps = {
  message: string
  tone?: 'info' | 'error'
  icon?: ComponentProps<typeof MaterialIcons>['name']
}

export function Banner({ message, tone = 'info', icon }: BannerProps) {
  const isError = tone === 'error'
  const color = isError ? colors.roseStrong : colors.primary

  return (
    <View
      accessibilityRole={isError ? 'alert' : undefined}
      style={[styles.container, isError ? styles.error : styles.info]}
    >
      <MaterialIcons
        name={icon ?? (isError ? 'error-outline' : 'info-outline')}
        size={20}
        color={color}
      />
      <AppText variant="bodySmall" color={color} style={styles.message}>
        {message}
      </AppText>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.sm,
    padding: 12,
    borderRadius: radius.md,
  },
  info: {
    backgroundColor: colors.primarySoft,
  },
  error: {
    backgroundColor: colors.roseSoft,
  },
  message: {
    flex: 1,
  },
})

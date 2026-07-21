import React from 'react'
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
} from 'react-native'

import { AppText } from './AppText'
import { button, colors } from '../theme'

interface AppButtonProps {
  title?: string
  icon?: React.ReactNode

  onPress: () => void

  variant?: 'primary' | 'secondary' | 'ghost'

  size?: 'small' | 'medium'

  shape?: 'pill' | 'rounded'

  fullWidth?: boolean

  disabled?: boolean

  loading?: boolean
}

export function AppButton({
  title,
  icon,
  onPress,
  variant = 'primary',
  size = 'medium',
  shape = 'pill',
  fullWidth = false,
  disabled = false,
  loading = false,
}: AppButtonProps) {
  const isSmall = size === 'small'

  const backgroundColor = getBackgroundColor(variant)

  const textColor = getTextColor(variant)

  const shadowStyle =
    variant === 'primary'
      ? button.shadows.primary
      : variant === 'secondary'
        ? button.shadows.secondary
        : undefined

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor,
          height: button.heights[size],
          borderRadius: button.radius[shape],
          paddingHorizontal: button.horizontalPadding[size],
          width: fullWidth ? '100%' : undefined,
          opacity: disabled ? 0.5 : pressed ? 0.9 : 1,
        },
        shadowStyle,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <View style={styles.content}>
          {!isSmall && title && (
            <AppText
              variant="body"
              style={{
                color: textColor,
              }}
            >
              {title}
            </AppText>
          )}

          {icon}
        </View>
      )}
    </Pressable>
  )
}

function getBackgroundColor(
  variant: 'primary' | 'secondary' | 'ghost',
) {
  switch (variant) {
    case 'secondary':
      return colors.secondary

    case 'ghost':
      return 'transparent'

    default:
      return colors.primary
  }
}

function getTextColor(
  variant: 'primary' | 'secondary' | 'ghost',
) {
  switch (variant) {
    case 'ghost':
      return colors.primary

    default:
      return colors.white
  }
}

const styles = StyleSheet.create({
  base: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
})
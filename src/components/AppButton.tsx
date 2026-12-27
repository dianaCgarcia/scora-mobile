import type { ComponentProps } from 'react'
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'

import { colors, radius, shadows, spacing } from '../theme'
import { AppText } from './AppText'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'

type AppButtonProps = {
  title: string
  onPress: () => void
  icon?: ComponentProps<typeof MaterialIcons>['name']
  variant?: Variant
  size?: 'small' | 'medium'
  disabled?: boolean
  loading?: boolean
}

const palette: Record<
  Variant,
  { background: string; border: string; text: string }
> = {
  primary: {
    background: colors.primary,
    border: colors.primary,
    text: colors.white,
  },
  secondary: {
    background: colors.surface,
    border: colors.borderStrong,
    text: colors.text,
  },
  ghost: {
    background: 'transparent',
    border: 'transparent',
    text: colors.primary,
  },
  danger: {
    background: colors.roseSoft,
    border: colors.roseSoft,
    text: colors.roseStrong,
  },
}

export function AppButton({
  title,
  onPress,
  icon,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
}: AppButtonProps) {
  const { background, border, text } = palette[variant]
  const isInactive = disabled || loading

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: isInactive, busy: loading }}
      onPress={onPress}
      disabled={isInactive}
      style={({ pressed }) => [
        styles.base,
        size === 'small' ? styles.small : styles.medium,
        { backgroundColor: background, borderColor: border },
        variant === 'primary' && !isInactive && shadows.floating,
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={text} />
      ) : (
        <>
          {icon && <MaterialIcons name={icon} size={20} color={text} />}
          <AppText
            variant={size === 'small' ? 'bodySmall' : 'subtitle'}
            color={text}
            numberOfLines={1}
            style={styles.title}
          >
            {title}
          </AppText>
        </>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.md,
  },
  small: {
    minHeight: 44,
    paddingHorizontal: spacing.md,
  },
  medium: {
    minHeight: 52,
    paddingHorizontal: spacing.lg,
  },
  title: {
    fontWeight: '600',
    flexShrink: 1,
  },
  disabled: {
    opacity: 0.45,
  },
  pressed: {
    opacity: 0.85,
  },
})

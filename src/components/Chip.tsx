import type { ComponentProps } from 'react'
import { Pressable, StyleSheet } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'

import { colors, radius } from '../theme'
import { AppText } from './AppText'

type ChipProps = {
  label: string
  onPress: () => void
  selected?: boolean
  icon?: ComponentProps<typeof MaterialIcons>['name']
  accessibilityLabel?: string
}

export function Chip({
  label,
  onPress,
  selected = false,
  icon,
  accessibilityLabel,
}: ChipProps) {
  const color = selected ? colors.primary : colors.textMuted

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected }}
      onPress={onPress}
      hitSlop={4}
      style={[styles.base, selected && styles.selected]}
    >
      <AppText
        variant="bodySmall"
        color={color}
        numberOfLines={1}
        style={styles.label}
      >
        {label}
      </AppText>
      {icon && <MaterialIcons name={icon} size={16} color={color} />}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    maxWidth: '100%',
    minHeight: 36,
    paddingHorizontal: 14,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  selected: {
    borderColor: colors.primaryBorder,
    backgroundColor: colors.primarySoft,
  },
  label: {
    fontWeight: '500',
    flexShrink: 1,
  },
})

import type { ComponentProps } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'

import { colors, radius, shadows, spacing } from '../theme'
import { AppText } from './AppText'

export type SegmentOption<T extends string> = {
  value: T
  label: string
  icon?: ComponentProps<typeof MaterialIcons>['name']
}

type SegmentedControlProps<T extends string> = {
  options: SegmentOption<T>[]
  value: T
  onChange: (value: T) => void
  disabled?: boolean
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  disabled = false,
}: SegmentedControlProps<T>) {
  return (
    <View
      accessibilityRole="tablist"
      style={[styles.container, disabled && styles.disabled]}
    >
      {options.map((option) => {
        const isSelected = option.value === value
        const color = isSelected ? colors.primary : colors.textMuted

        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityLabel={option.label}
            accessibilityState={{ selected: isSelected, disabled }}
            disabled={disabled}
            onPress={() => onChange(option.value)}
            style={[styles.segment, isSelected && styles.selected]}
          >
            {option.icon && (
              <MaterialIcons name={option.icon} size={18} color={color} />
            )}
            <AppText
              variant="bodySmall"
              color={color}
              numberOfLines={1}
              style={styles.label}
            >
              {option.label}
            </AppText>
          </Pressable>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: spacing.xs,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  segment: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    minHeight: 40,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.sm,
  },
  selected: {
    backgroundColor: colors.surface,
    ...shadows.card,
  },
  label: {
    fontWeight: '600',
    flexShrink: 1,
  },
  disabled: {
    opacity: 0.6,
  },
})

import type { ComponentProps } from 'react'
import { Pressable, StyleSheet } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'

import { colors, radius } from '../theme'

type IconButtonProps = {
  icon: ComponentProps<typeof MaterialIcons>['name']
  /** Lo lee el lector de pantalla: el botón no tiene texto visible. */
  label: string
  onPress: () => void
  color?: string
  outlined?: boolean
  disabled?: boolean
}

export function IconButton({
  icon,
  label,
  onPress,
  color = colors.text,
  outlined = false,
  disabled = false,
}: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        outlined && styles.outlined,
        (pressed || disabled) && styles.dimmed,
      ]}
    >
      <MaterialIcons name={icon} size={22} color={color} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
  outlined: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dimmed: {
    opacity: 0.5,
  },
})

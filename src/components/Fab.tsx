import { Pressable, StyleSheet } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'

import { colors, radius, shadows, spacing } from '../theme'
import { AppText } from './AppText'

/** Espacio que hay que dejar al final de una lista para que el FAB no la tape. */
export const FAB_CLEARANCE = 96

type FabProps = {
  label: string
  onPress: () => void
}

export function Fab({ label, onPress }: FabProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <MaterialIcons name="add" size={22} color={colors.white} />
      <AppText variant="subtitle" color={colors.white}>
        {label}
      </AppText>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: spacing.md,
    bottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: 56,
    paddingHorizontal: 20,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    ...shadows.floating,
  },
  pressed: {
    opacity: 0.9,
  },
})

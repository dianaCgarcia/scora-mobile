import { StyleSheet, Switch, View } from 'react-native'

import { colors, spacing } from '../theme'
import { AppText } from './AppText'

type SwitchRowProps = {
  label: string
  value: boolean
  onChange: (value: boolean) => void
  hint?: string
  disabled?: boolean
}

export function SwitchRow({
  label,
  value,
  onChange,
  hint,
  disabled = false,
}: SwitchRowProps) {
  return (
    <View style={styles.container}>
      <View style={styles.texts}>
        <AppText variant="bodySmall" style={styles.label}>
          {label}
        </AppText>
        {hint && (
          <AppText variant="label" color={colors.textMuted} style={styles.hint}>
            {hint}
          </AppText>
        )}
      </View>
      <Switch
        accessibilityLabel={label}
        value={value}
        onValueChange={onChange}
        disabled={disabled}
        trackColor={{ false: colors.borderStrong, true: colors.primary }}
        thumbColor={colors.white}
        ios_backgroundColor={colors.borderStrong}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  label: {
    fontWeight: '600',
  },
  hint: {
    fontWeight: '400',
  },
})

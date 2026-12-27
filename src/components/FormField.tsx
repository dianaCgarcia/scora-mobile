import type { ReactNode } from 'react'
import { StyleSheet, View } from 'react-native'

import { colors, spacing } from '../theme'
import { AppText } from './AppText'

type FormFieldProps = {
  children: ReactNode
  label?: string
  required?: boolean
  hint?: string
  error?: string
}

export function FormField({
  children,
  label,
  required = false,
  hint,
  error,
}: FormFieldProps) {
  return (
    <View style={styles.container}>
      {label && (
        <AppText variant="bodySmall" style={styles.label}>
          {label}
          {required && <AppText color={colors.roseStrong}> *</AppText>}
        </AppText>
      )}

      {children}

      {error ? (
        <AppText
          variant="label"
          color={colors.roseStrong}
          accessibilityLiveRegion="polite"
        >
          {error}
        </AppText>
      ) : (
        hint && (
          <AppText variant="label" color={colors.textMuted} style={styles.hint}>
            {hint}
          </AppText>
        )
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  label: {
    fontWeight: '600',
  },
  hint: {
    fontWeight: '400',
  },
})

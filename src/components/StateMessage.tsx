import type { ComponentProps } from 'react'
import { StyleSheet, View } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

import { getErrorKey } from '../api/errors'
import { colors, radius, spacing } from '../theme'
import { AppButton } from './AppButton'
import { AppText } from './AppText'

type EmptyStateProps = {
  icon: ComponentProps<typeof MaterialIcons>['name']
  title: string
  message?: string
  action?: { label: string; onPress: () => void }
}

export function EmptyState({ icon, title, message, action }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <MaterialIcons name={icon} size={32} color={colors.primary} />
      </View>
      <AppText variant="heading" align="center">
        {title}
      </AppText>
      {message && (
        <AppText
          variant="bodySmall"
          color={colors.textMuted}
          align="center"
          style={styles.message}
        >
          {message}
        </AppText>
      )}
      {action && (
        <View style={styles.action}>
          <AppButton title={action.label} onPress={action.onPress} />
        </View>
      )}
    </View>
  )
}

type ErrorStateProps = {
  error: unknown
  onRetry: () => void
}

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  const { t } = useTranslation()

  return (
    <EmptyState
      icon="cloud-off"
      title={t('errors.loadTitle')}
      message={t(getErrorKey(error))}
      action={{ label: t('common.retry'), onPress: onRetry }}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  icon: {
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.xl,
    backgroundColor: colors.primarySoft,
    marginBottom: spacing.sm,
  },
  message: {
    maxWidth: 300,
  },
  action: {
    marginTop: spacing.md,
  },
})

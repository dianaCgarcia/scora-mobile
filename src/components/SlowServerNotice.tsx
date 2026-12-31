import { useEffect, useState } from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'
import { useIsFetching, useIsMutating } from '@tanstack/react-query'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useTranslation } from 'react-i18next'

import { queryKeys } from '../hooks/queryKeys'
import { colors, radius, shadows, spacing } from '../theme'
import { AppText } from './AppText'

const SLOW_AFTER_MS = 5000
// Por encima de los botones fijos al pie de las pantallas.
const BOTTOM_OFFSET = 96

/**
 * El servidor se duerme tras un rato sin uso y el primer pedido tarda cerca de
 * un minuto. Avisa que la app sigue esperando.
 */
export function SlowServerNotice() {
  // Las predicciones tardan aunque el servidor esté despierto, y su pantalla ya
  // avisa que hay que esperar.
  const mutating = useIsMutating({
    predicate: ({ options }) =>
      options.mutationKey?.[0] !== queryKeys.prediction[0],
  })
  const isWaiting = useIsFetching() + mutating > 0

  // Se monta de nuevo en cada espera, así el contador arranca de cero.
  return isWaiting ? <DelayedNotice /> : null
}

function DelayedNotice() {
  const { t } = useTranslation()
  const insets = useSafeAreaInsets()
  const [isSlow, setIsSlow] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsSlow(true), SLOW_AFTER_MS)
    return () => clearTimeout(timer)
  }, [])

  if (!isSlow) return null

  return (
    <View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={[styles.container, { bottom: insets.bottom + BOTTOM_OFFSET }]}
    >
      <ActivityIndicator color={colors.white} />
      <AppText variant="bodySmall" color={colors.white} style={styles.text}>
        {t('common.slowServer')}
      </AppText>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.text,
    ...shadows.floating,
  },
  text: {
    flex: 1,
  },
})

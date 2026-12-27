import type { ComponentProps } from 'react'
import { StyleSheet, View } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

import { colors, spacing } from '../../theme'
import { AppText } from '../AppText'

const features: {
  key: 'schemas' | 'sharing' | 'ratings'
  icon: ComponentProps<typeof MaterialIcons>['name']
  color: string
}[] = [
  { key: 'schemas', icon: 'tune', color: colors.primary },
  { key: 'sharing', icon: 'group', color: colors.emerald },
  { key: 'ratings', icon: 'star-half', color: colors.amber },
]

export function FeatureList() {
  const { t } = useTranslation()

  return (
    <View style={styles.container}>
      {features.map((feature) => (
        <View key={feature.key} style={styles.row}>
          <MaterialIcons name={feature.icon} size={24} color={feature.color} />
          <View style={styles.texts}>
            <AppText variant="subtitle">
              {t(`home.features.${feature.key}.title`)}
            </AppText>
            <AppText variant="bodySmall" color={colors.textMuted}>
              {t(`home.features.${feature.key}.description`)}
            </AppText>
          </View>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  texts: {
    flex: 1,
    gap: 2,
  },
})

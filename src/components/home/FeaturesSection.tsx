import React from 'react'
import { StyleSheet } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

import { AppCard } from '../AppCard'
import { AppText } from '../AppText'

import {
  colors,
  spacing,
} from '../../theme'

type Feature = {
  icon: React.ComponentProps<typeof MaterialIcons>['name']
  color: string
  title: string
  description: string
}

export function FeaturesSection() {
  const { t } = useTranslation()

  const features: Feature[] = [
    {
      icon: 'verified',
      color: colors.primary,
      title: t('home.features.privacy.title'),
      description: t('home.features.privacy.description'),
    },
    {
      icon: 'auto-awesome-motion',
      color: colors.secondary,
      title: t('home.features.organization.title'),
      description: t('home.features.organization.description'),
    },
    {
      icon: 'ios-share',
      color: colors.danger,
      title: t('home.features.export.title'),
      description: t('home.features.export.description'),
    },
  ]

  return (
    <>
      {features.map(feature => (
        <AppCard
          key={feature.title}
          style={styles.card}
        >
          <MaterialIcons
            name={feature.icon}
            size={28}
            color={feature.color}
          />

          <AppText
            variant="subtitle"
            style={styles.title}
          >
            {feature.title}
          </AppText>

          <AppText style={styles.description}>
            {feature.description}
          </AppText>
        </AppCard>
      ))}
    </>
  )
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    alignItems: 'center',
    marginTop: spacing.lg,
  },

  title: {
    textAlign: 'center',
    marginTop: spacing.sm,
  },

  description: {
    textAlign: 'center',
    marginTop: spacing.xs,
  },
})
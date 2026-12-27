import type { ComponentProps } from 'react'
import { StyleSheet, View } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

import { colors, radius, spacing } from '../../theme'
import { AppCard } from '../AppCard'
import { AppText } from '../AppText'
import { Badge, type BadgeTone } from '../Badge'

type Example = {
  key: 'books' | 'cinema' | 'coffee'
  icon: ComponentProps<typeof MaterialIcons>['name']
  background: string
  foreground: string
  score: string
  scoreIcon: ComponentProps<typeof MaterialIcons>['name']
  scoreTone: BadgeTone
}

const examples: Example[] = [
  {
    key: 'cinema',
    icon: 'local-movies',
    background: colors.primarySoft,
    foreground: colors.primary,
    score: '9.4/10',
    scoreIcon: 'star',
    scoreTone: 'amber',
  },
  {
    key: 'books',
    icon: 'menu-book',
    background: colors.emeraldSoft,
    foreground: colors.emeraldStrong,
    score: '4.5/5',
    scoreIcon: 'star',
    scoreTone: 'amber',
  },
  {
    key: 'coffee',
    icon: 'local-cafe',
    background: colors.amberSoft,
    foreground: colors.amberStrong,
    score: '92%',
    scoreIcon: 'thumb-up',
    scoreTone: 'rose',
  },
]

/** Muestra que cada colección tiene sus propios campos y su propia escala. */
export function CollectionShowcase() {
  const { t } = useTranslation()

  return (
    <View style={styles.container}>
      {examples.map((example) => (
        <AppCard key={example.key} style={styles.card}>
          <View style={[styles.icon, { backgroundColor: example.background }]}>
            <MaterialIcons
              name={example.icon}
              size={24}
              color={example.foreground}
            />
          </View>
          <View style={styles.texts}>
            <AppText variant="subtitle" numberOfLines={1}>
              {t(`home.showcase.${example.key}.title`)}
            </AppText>
            <AppText variant="label" color={colors.textMuted} numberOfLines={1}>
              {t(`home.showcase.${example.key}.fields`)}
            </AppText>
          </View>
          <Badge
            label={example.score}
            icon={example.scoreIcon}
            tone={example.scoreTone}
          />
        </AppCard>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
  texts: {
    flex: 1,
    gap: spacing.xs / 2,
  },
})

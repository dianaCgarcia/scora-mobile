import { StyleSheet, View } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

import type { CollectionSummary } from '../../types/models'
import { colors, radius, spacing } from '../../theme'
import { AppCard } from '../AppCard'
import { AppText } from '../AppText'
import { CoverImage } from '../CoverImage'
import { RoleBadge } from '../RoleBadge'
import { RatingTypeBadge } from './RatingTypeBadge'

type CollectionCardProps = {
  collection: CollectionSummary
  onPress: () => void
}

export function CollectionCard({ collection, onPress }: CollectionCardProps) {
  const { t } = useTranslation()
  const itemCount = t('collections.itemCount', { count: collection.itemCount })

  return (
    <AppCard
      onPress={onPress}
      accessibilityLabel={`${collection.name}, ${itemCount}`}
      style={styles.card}
    >
      <CoverImage name={collection.name} style={styles.cover} />

      <View style={styles.content}>
        <AppText variant="subtitle" numberOfLines={1}>
          {collection.name}
        </AppText>
        <AppText variant="bodySmall" color={colors.textMuted} numberOfLines={1}>
          {collection.description || itemCount}
        </AppText>

        <View style={styles.badges}>
          <RoleBadge role={collection.role} />
          <RatingTypeBadge config={collection} />
          {collection.description ? (
            <View style={styles.count}>
              <MaterialIcons
                name="layers"
                size={14}
                color={colors.textMuted}
              />
              <AppText variant="label" color={colors.textMuted}>
                {collection.itemCount}
              </AppText>
            </View>
          ) : null}
        </View>
      </View>

      <MaterialIcons
        name="chevron-right"
        size={22}
        color={colors.placeholder}
      />
    </AppCard>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  cover: {
    width: 64,
    height: 76,
    borderRadius: radius.md,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  count: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
})

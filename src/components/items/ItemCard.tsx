import { StyleSheet, View } from 'react-native'

import type { Item, RatingConfig } from '../../types/models'
import { colors, radius, spacing } from '../../theme'
import { AppCard } from '../AppCard'
import { AppText } from '../AppText'
import { CoverImage } from '../CoverImage'
import { formatDetailValue } from '../dynamic/fieldValues'
import { ScoreBadge } from '../ScoreBadge'

export type ItemLayout = 'list' | 'grid'

type ItemCardProps = {
  item: Item
  config: RatingConfig
  layout: ItemLayout
  onPress: () => void
}

function summarize(item: Item): string {
  return item.detailValues
    .map((value) =>
      value.field.type === 'MULTI_STRING'
        ? value.valueStringArray.join(', ')
        : formatDetailValue(value),
    )
    .filter(Boolean)
    .join(' · ')
}

export function ItemCard({ item, config, layout, onPress }: ItemCardProps) {
  const summary = summarize(item)
  const isGrid = layout === 'grid'

  return (
    <AppCard
      onPress={onPress}
      accessibilityLabel={item.name}
      padding={false}
      style={isGrid ? styles.gridCard : styles.listCard}
    >
      <CoverImage
        name={item.name}
        imageUrl={item.imageUrl}
        style={isGrid ? styles.gridCover : styles.listCover}
      />
      <View style={isGrid ? styles.gridContent : styles.listContent}>
        <AppText variant="subtitle" numberOfLines={isGrid ? 1 : 2}>
          {item.name}
        </AppText>
        {summary ? (
          <AppText
            variant="bodySmall"
            color={colors.textMuted}
            numberOfLines={isGrid ? 1 : 2}
          >
            {summary}
          </AppText>
        ) : null}
        <View style={styles.score}>
          <ScoreBadge score={item.averageScore} config={config} />
        </View>
      </View>
    </AppCard>
  )
}

const styles = StyleSheet.create({
  listCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: 12,
  },
  listCover: {
    width: 72,
    height: 92,
    borderRadius: radius.md,
  },
  listContent: {
    flex: 1,
    gap: 2,
  },
  gridCard: {
    // Media fila: si el último queda solo, no se estira a todo el ancho.
    width: '48%',
  },
  gridCover: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderTopLeftRadius: radius.lg - 1,
    borderTopRightRadius: radius.lg - 1,
  },
  gridContent: {
    gap: 2,
    padding: 12,
  },
  score: {
    flexDirection: 'row',
    marginTop: 6,
  },
})

import type { ComponentProps } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

import { colors, radius, spacing } from '../../theme'
import type { Prediction, RatedItem } from '../../types/models'
import { formatNumber } from '../../utils/rating'
import { AppCard } from '../AppCard'
import { AppText } from '../AppText'
import { Badge } from '../Badge'
import { Banner } from '../Banner'

const verdictStyles: Record<
  Prediction['verdict'],
  {
    icon: ComponentProps<typeof MaterialIcons>['name']
    background: string
    color: string
  }
> = {
  LIKE: {
    icon: 'thumb-up',
    background: colors.emeraldSoft,
    color: colors.emeraldStrong,
  },
  UNSURE: {
    icon: 'thumbs-up-down',
    background: colors.amberSoft,
    color: colors.amberStrong,
  },
  DISLIKE: {
    icon: 'thumb-down',
    background: colors.roseSoft,
    color: colors.roseStrong,
  },
}

type PredictionResultProps = {
  prediction: Prediction
  onOpenItem: (itemId: string) => void
}

export function PredictionResult({
  prediction,
  onOpenItem,
}: PredictionResultProps) {
  const { t } = useTranslation()

  if (!prediction.identified) {
    return (
      <Banner
        icon="image-search"
        message={`${t('prediction.unidentified')}. ${prediction.reason}`}
      />
    )
  }

  const { icon, background, color } = verdictStyles[prediction.verdict]

  return (
    <View style={styles.container} accessibilityLiveRegion="polite">
      <AppCard style={styles.card}>
        <View style={[styles.verdict, { backgroundColor: background }]}>
          <MaterialIcons name={icon} size={24} color={color} />
          <AppText variant="heading" color={color} style={styles.flexible}>
            {t(`prediction.verdicts.${prediction.verdict}`)}
          </AppText>
        </View>

        <View>
          <AppText variant="subtitle">{prediction.name}</AppText>
          {prediction.description ? (
            <AppText variant="bodySmall" color={colors.textMuted}>
              {prediction.description}
            </AppText>
          ) : null}
        </View>

        <AppText>{prediction.reason}</AppText>

        <View style={styles.badges}>
          {prediction.predictedRating !== null && (
            <Badge
              tone="primary"
              label={t('prediction.estimated', {
                score: formatNumber(prediction.predictedRating),
              })}
            />
          )}
          <Badge label={t(`prediction.confidence.${prediction.confidence}`)} />
        </View>
      </AppCard>

      {prediction.alreadyRated && (
        <RatedItems
          title={t('prediction.alreadyRated')}
          items={[prediction.alreadyRated]}
          onOpenItem={onOpenItem}
        />
      )}
      {prediction.similarItems.length > 0 && (
        <RatedItems
          title={t('prediction.similar')}
          items={prediction.similarItems}
          onOpenItem={onOpenItem}
        />
      )}

      <AppText variant="label" color={colors.textMuted} align="center">
        {t('prediction.disclaimer')}
      </AppText>
    </View>
  )
}

function RatedItems({
  title,
  items,
  onOpenItem,
}: {
  title: string
  items: RatedItem[]
  onOpenItem: (itemId: string) => void
}) {
  const { t } = useTranslation()

  const ratingLabel = ({ numericRating, simpleRating }: RatedItem) =>
    numericRating !== null
      ? formatNumber(numericRating)
      : t(simpleRating ? 'ratings.like' : 'ratings.dislike')

  return (
    <View style={styles.group}>
      <AppText variant="subtitle">{title}</AppText>
      <AppCard padding={false}>
        {items.map((item, index) => (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            accessibilityLabel={`${item.name}, ${ratingLabel(item)}`}
            onPress={() => onOpenItem(item.id)}
            style={({ pressed }) => [
              styles.row,
              index > 0 && styles.separator,
              pressed && styles.pressed,
            ]}
          >
            <AppText
              variant="bodySmall"
              numberOfLines={2}
              style={styles.flexible}
            >
              {item.name}
            </AppText>
            <Badge tone="primary" label={ratingLabel(item)} />
            <MaterialIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>
        ))}
      </AppCard>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  card: {
    gap: 12,
  },
  verdict: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: radius.md,
  },
  flexible: {
    flex: 1,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  group: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 52,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  separator: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  pressed: {
    opacity: 0.6,
  },
})

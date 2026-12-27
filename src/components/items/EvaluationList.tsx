import { StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { useAuth } from '../../context/AuthContext'
import { useItemEvaluations } from '../../hooks/useItems'
import type { EvaluationWithUser, RatingConfig } from '../../types/models'
import { colors, spacing } from '../../theme'
import { formatNumber } from '../../utils/rating'
import { AppCard } from '../AppCard'
import { AppText } from '../AppText'
import { Avatar } from '../Avatar'
import { Badge } from '../Badge'
import { SkeletonList } from '../Skeleton'
import { ErrorState } from '../StateMessage'

type EvaluationListProps = {
  itemId: string
  config: RatingConfig
}

export function EvaluationList({ itemId, config }: EvaluationListProps) {
  const { t } = useTranslation()
  const { data, error, refetch } = useItemEvaluations(itemId)

  if (!data) {
    return error ? (
      <ErrorState error={error} onRetry={() => void refetch()} />
    ) : (
      <SkeletonList count={1} height={88} />
    )
  }

  if (data.length === 0) {
    return (
      <AppText variant="bodySmall" color={colors.textMuted}>
        {t('evaluation.empty')}
      </AppText>
    )
  }

  return (
    <AppCard padding={false}>
      {data.map((evaluation, index) => (
        <EvaluationRow
          key={evaluation.id}
          evaluation={evaluation}
          config={config}
          separated={index > 0}
        />
      ))}
    </AppCard>
  )
}

function EvaluationRow({
  evaluation,
  config,
  separated,
}: {
  evaluation: EvaluationWithUser
  config: RatingConfig
  separated: boolean
}) {
  const { t, i18n } = useTranslation()
  const { user } = useAuth()

  const name = evaluation.user.username ?? t('evaluation.unnamedUser')
  const date = new Date(evaluation.updatedAt).toLocaleDateString(
    i18n.language,
    { day: 'numeric', month: 'short', year: 'numeric' },
  )

  return (
    <View style={[styles.row, separated && styles.separator]}>
      <Avatar name={name} size={36} />
      <View style={styles.content}>
        <View style={styles.heading}>
          <View style={styles.author}>
            <AppText variant="subtitle" numberOfLines={1}>
              {evaluation.userId === user?.id ? t('evaluation.you') : name}
            </AppText>
            <AppText variant="label" color={colors.textMuted}>
              {date}
            </AppText>
          </View>
          {config.ratingType === 'SIMPLE' ? (
            <Badge
              tone={evaluation.simpleRating ? 'rose' : 'neutral'}
              icon={evaluation.simpleRating ? 'thumb-up' : 'thumb-down'}
              label={t(
                evaluation.simpleRating ? 'ratings.like' : 'ratings.dislike',
              )}
            />
          ) : (
            <Badge
              tone="amber"
              icon="star"
              label={formatNumber(evaluation.numericRating ?? 0)}
            />
          )}
        </View>
        {evaluation.notes ? (
          <AppText variant="bodySmall">{evaluation.notes}</AppText>
        ) : null}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
    padding: spacing.md,
  },
  separator: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  content: {
    flex: 1,
    gap: spacing.sm,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  author: {
    flex: 1,
  },
})

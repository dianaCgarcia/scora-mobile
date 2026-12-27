import { useTranslation } from 'react-i18next'

import type { RatingConfig } from '../types/models'
import { formatNumber } from '../utils/rating'
import { Badge } from './Badge'

type ScoreBadgeProps = {
  score: number | null
  config: RatingConfig
}

/** Puntaje promedio de un ítem: "★ 9.4/10" o el porcentaje de Me gusta. */
export function ScoreBadge({ score, config }: ScoreBadgeProps) {
  const { t } = useTranslation()

  if (score === null) {
    return <Badge label={t('ratings.unrated')} />
  }

  if (config.ratingType === 'SIMPLE') {
    return (
      <Badge tone="rose" icon="thumb-up" label={`${Math.round(score)}%`} />
    )
  }

  return (
    <Badge
      tone="amber"
      icon="star"
      label={`${formatNumber(score)}/${formatNumber(config.numericMax ?? 0)}`}
    />
  )
}

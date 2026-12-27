import { useTranslation } from 'react-i18next'

import type { RatingConfig } from '../../types/models'
import { formatScale } from '../../utils/rating'
import { Badge } from '../Badge'

export function RatingTypeBadge({ config }: { config: RatingConfig }) {
  const { t } = useTranslation()

  return config.ratingType === 'SIMPLE' ? (
    <Badge tone="rose" icon="thumb-up" label={t('ratings.simpleShort')} />
  ) : (
    <Badge tone="amber" icon="star" label={formatScale(config)} />
  )
}

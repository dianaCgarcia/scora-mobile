import type { RatingConfig, RatingType } from '../../types/models'
import { formatNumber } from '../../utils/rating'
import { parseDecimal } from '../../utils/validation'

export interface RatingDraft {
  ratingType: RatingType
  min: string
  max: string
  allowDecimals: boolean
}

export type RatingDraftError = 'number' | 'integer' | 'order'

export function toRatingDraft(config?: RatingConfig): RatingDraft {
  return {
    ratingType: config?.ratingType ?? 'NUMERIC',
    min: formatNumber(config?.numericMin ?? 1),
    max: formatNumber(config?.numericMax ?? 10),
    allowDecimals: config?.allowDecimals ?? true,
  }
}

export function validateRatingDraft(
  draft: RatingDraft,
): RatingDraftError | undefined {
  if (draft.ratingType === 'SIMPLE') return undefined

  const min = parseDecimal(draft.min)
  const max = parseDecimal(draft.max)

  if (min === null || max === null) return 'number'
  if (!draft.allowDecimals && !(Number.isInteger(min) && Number.isInteger(max))) {
    return 'integer'
  }
  return min < max ? undefined : 'order'
}

/** Solo para borradores que pasaron validateRatingDraft. */
export function toRatingDto(draft: RatingDraft) {
  if (draft.ratingType === 'SIMPLE') {
    return { ratingType: draft.ratingType }
  }

  return {
    ratingType: draft.ratingType,
    numericMin: parseDecimal(draft.min) ?? undefined,
    numericMax: parseDecimal(draft.max) ?? undefined,
    allowDecimals: draft.allowDecimals,
  }
}

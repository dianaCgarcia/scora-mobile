import type { RatingConfig } from '../types/models'

const MAX_DECIMALS = 2

/** Hasta dos decimales y sin ceros de más: 9.40 se muestra como 9.4. */
export function formatNumber(value: number): string {
  return String(Number(value.toFixed(MAX_DECIMALS)))
}

export function formatScale(config: RatingConfig): string {
  return `${formatNumber(config.numericMin ?? 0)}–${formatNumber(config.numericMax ?? 0)}`
}

/** Límites que se pueden elegir: sin decimales, solo enteros dentro del rango. */
export function getRatingBounds(config: RatingConfig) {
  const min = config.numericMin ?? 0
  const max = config.numericMax ?? 0

  return config.allowDecimals
    ? { min, max }
    : { min: Math.ceil(min), max: Math.floor(max) }
}

export function isValidRating(value: number, config: RatingConfig): boolean {
  const { min, max } = getRatingBounds(config)
  if (value < min || value > max) return false

  return config.allowDecimals
    ? Number(value.toFixed(MAX_DECIMALS)) === value
    : Number.isInteger(value)
}

export type RatingLevel = 'poor' | 'fair' | 'good' | 'great' | 'exceptional'

export function getRatingLevel(value: number, config: RatingConfig): RatingLevel {
  const { min, max } = getRatingBounds(config)
  const ratio = max > min ? (value - min) / (max - min) : 1

  if (ratio >= 0.9) return 'exceptional'
  if (ratio >= 0.7) return 'great'
  if (ratio >= 0.5) return 'good'
  if (ratio >= 0.3) return 'fair'
  return 'poor'
}

export const MIN_PASSWORD_LENGTH = 8
export const MIN_COLLECTION_NAME_LENGTH = 3
export const MIN_YEAR = 1900
const MAX_FUTURE_YEARS = 10

export function getMaxYear(): number {
  return new Date().getFullYear() + MAX_FUTURE_YEARS
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
}

/** Acepta coma o punto decimal. Devuelve null si no es un número completo. */
export function parseDecimal(text: string): number | null {
  const normalized = text.trim().replace(',', '.')
  return /^-?\d+(\.\d+)?$/.test(normalized) ? Number(normalized) : null
}

/** Mismo formato con el que el backend guarda las opciones de un campo. */
export function normalizeTag(value: string): string {
  return value.trim().toUpperCase()
}

/** Agrega la etiqueta normalizada, si no está vacía ni repetida. */
export function addTag(tags: string[], rawTag: string): string[] {
  const tag = normalizeTag(rawTag)
  return tag && !tags.includes(tag) ? [...tags, tag] : tags
}

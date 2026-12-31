import type { DetailField, Item } from '../types/models'
import { sortAlphabetically } from './text'
import { parseDecimal } from './validation'

export interface FieldFilter {
  /** STRING y MULTI_STRING: el ítem tiene que tener al menos uno. */
  values?: string[]
  /** NUMBER y YEAR: límites incluidos. Cada uno es opcional. */
  min?: number
  max?: number
}

/** Un filtro por id de campo. El ítem tiene que cumplirlos todos. */
export type ItemFilters = Record<string, FieldFilter>

function getTexts(item: Item, fieldId: string): string[] {
  const value = item.detailValues.find((detail) => detail.fieldId === fieldId)
  if (!value) return []
  return value.valueString ? [value.valueString] : value.valueStringArray
}

/**
 * Valores de un campo que dan resultados junto con los demás filtros. El filtro
 * del propio campo no cuenta, porque sus valores se suman entre sí.
 */
export function getAvailableValues(
  items: Item[],
  filters: ItemFilters,
  fieldId: string,
): string[] {
  const { [fieldId]: _own, ...others } = filters
  const matching = items.filter((item) => matchesFilters(item, others))
  return sortAlphabetically([
    ...new Set(matching.flatMap((item) => getTexts(item, fieldId))),
  ])
}

export function matchesFilters(item: Item, filters: ItemFilters): boolean {
  return Object.entries(filters).every(([fieldId, { values, min, max }]) => {
    if (values) {
      return getTexts(item, fieldId).some((text) => values.includes(text))
    }

    const number = item.detailValues.find(
      (detail) => detail.fieldId === fieldId,
    )?.valueNumber
    if (number == null) return false

    return (
      (min === undefined || number >= min) &&
      (max === undefined || number <= max)
    )
  })
}

/** Quita los filtros de campos que ya no existen en la colección. */
export function keepKnownFilters(
  filters: ItemFilters,
  fields: DetailField[],
): ItemFilters {
  const ids = new Set(fields.map((field) => field.id))
  return Object.fromEntries(
    Object.entries(filters).filter(([fieldId]) => ids.has(fieldId)),
  )
}

/** Lo que se está editando en la pantalla de filtros. */
export interface FilterDraft {
  values: string[]
  min: string
  max: string
}

export type FilterError = 'number' | 'order'

export const emptyFilterDraft: FilterDraft = { values: [], min: '', max: '' }

export function toFilterDrafts(
  filters: ItemFilters,
): Record<string, FilterDraft> {
  return Object.fromEntries(
    Object.entries(filters).map(([fieldId, { values, min, max }]) => [
      fieldId,
      {
        values: values ?? [],
        min: min === undefined ? '' : String(min),
        max: max === undefined ? '' : String(max),
      },
    ]),
  )
}

export function validateFilterDraft(
  draft: FilterDraft,
): FilterError | undefined {
  const [min, max] = [draft.min, draft.max].map((text) =>
    text.trim() ? parseDecimal(text) : undefined,
  )

  if (min === null || max === null) return 'number'
  if (min !== undefined && max !== undefined && min > max) return 'order'
  return undefined
}

/** Los borradores con errores se ignoran. */
export function toItemFilters(
  drafts: Record<string, FilterDraft>,
): ItemFilters {
  const filters: ItemFilters = {}

  for (const [fieldId, draft] of Object.entries(drafts)) {
    if (validateFilterDraft(draft)) continue

    const min = parseDecimal(draft.min) ?? undefined
    const max = parseDecimal(draft.max) ?? undefined

    if (draft.values.length > 0) {
      filters[fieldId] = { values: draft.values }
    } else if (min !== undefined || max !== undefined) {
      filters[fieldId] = { min, max }
    }
  }

  return filters
}

/**
 * Quita de los demás campos los valores que dejaron de dar resultados después de
 * editar uno. Los valores del campo editado y los rangos no se tocan.
 */
export function dropUnavailableValues(
  items: Item[],
  drafts: Record<string, FilterDraft>,
  editedFieldId: string,
): Record<string, FilterDraft> {
  const others = Object.keys(drafts).filter(
    (fieldId) => fieldId !== editedFieldId && drafts[fieldId].values.length > 0,
  )

  const filters = toItemFilters(drafts)
  const fixed = Object.fromEntries(
    Object.entries(filters).filter(([fieldId]) => !others.includes(fieldId)),
  )
  let matching = items.filter((item) => matchesFilters(item, fixed))
  // Un rango sin resultados no es motivo para borrar lo elegido.
  if (matching.length === 0) return drafts

  // De a uno, para quitar solo los campos que no combinan con los anteriores.
  for (const fieldId of others) {
    const next = matching.filter((item) =>
      matchesFilters(item, { [fieldId]: filters[fieldId] }),
    )
    if (next.length > 0) matching = next
  }

  const result = { ...drafts }
  for (const fieldId of others) {
    const used = new Set(matching.flatMap((item) => getTexts(item, fieldId)))
    const draft = drafts[fieldId]
    result[fieldId] = {
      ...draft,
      values: draft.values.filter((value) => used.has(value)),
    }
  }
  return result
}

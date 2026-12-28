import type { DetailValueInput } from '../../types/dtos'
import type { DetailField, DetailValue } from '../../types/models'
import { formatNumber } from '../../utils/rating'
import {
  getMaxYear,
  MIN_YEAR,
  parseDecimal,
} from '../../utils/validation'

/** Lo que se está editando de un campo, antes de convertirlo al tipo real. */
export interface FieldValue {
  /** STRING, NUMBER y YEAR */
  text: string
  /** MULTI_STRING */
  tags: string[]
}

export type FieldValues = Record<string, FieldValue>

export type FieldError = 'required' | 'number' | 'year'

export const emptyFieldValue: FieldValue = { text: '', tags: [] }

export function toFieldValues(detailValues: DetailValue[]): FieldValues {
  return Object.fromEntries(
    detailValues.map((value) => [
      value.fieldId,
      {
        text:
          value.valueString ??
          (value.valueNumber !== null ? String(value.valueNumber) : ''),
        tags: value.valueStringArray,
      },
    ]),
  )
}

export function validateField(
  field: DetailField,
  value: FieldValue,
): FieldError | undefined {
  if (field.type === 'MULTI_STRING') {
    return field.required && value.tags.length === 0 ? 'required' : undefined
  }

  if (!value.text.trim()) {
    return field.required ? 'required' : undefined
  }

  if (field.type === 'NUMBER') {
    return parseDecimal(value.text) === null ? 'number' : undefined
  }

  if (field.type === 'YEAR') {
    const year = parseDecimal(value.text)
    const isValid =
      year !== null &&
      Number.isInteger(year) &&
      year >= MIN_YEAR &&
      year <= getMaxYear()
    return isValid ? undefined : 'year'
  }

  return undefined
}

/**
 * Convierte lo editado al formato de la API. Los campos vacíos también se
 * envían: al editar, es lo que borra el valor anterior.
 */
export function toDetailValueInputs(
  fields: DetailField[],
  values: FieldValues,
): DetailValueInput[] {
  return fields.map((field) => {
    const value = values[field.id] ?? emptyFieldValue

    switch (field.type) {
      case 'STRING':
        return { fieldId: field.id, valueString: value.text }
      case 'MULTI_STRING':
        return { fieldId: field.id, valueStringArray: value.tags }
      case 'NUMBER':
      case 'YEAR':
        return {
          fieldId: field.id,
          valueNumber: parseDecimal(value.text) ?? undefined,
        }
    }
  })
}

/** Texto de solo lectura de un valor que no es MULTI_STRING. */
export function formatDetailValue(value: DetailValue): string {
  if (value.valueNumber !== null) return formatNumber(value.valueNumber)
  return value.valueString ?? ''
}

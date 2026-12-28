import type { CreateDetailFieldDto } from '../../types/dtos'
import type { DetailFieldType } from '../../types/models'
import { addTag } from '../../utils/validation'

/** Campo que se está definiendo y todavía no existe en el backend. */
export interface FieldDraft {
  key: string
  name: string
  type: DetailFieldType
  required: boolean
  tags: string[]
  pendingTag: string
}

let nextKey = 0

export function createFieldDraft(): FieldDraft {
  nextKey += 1

  return {
    key: String(nextKey),
    name: '',
    type: 'STRING',
    required: false,
    tags: [],
    pendingTag: '',
  }
}

export function toCreateFieldDto(draft: FieldDraft): CreateDetailFieldDto {
  return {
    name: draft.name.trim(),
    type: draft.type,
    required: draft.required,
    options:
      draft.type === 'MULTI_STRING'
        ? addTag(draft.tags, draft.pendingTag)
        : undefined,
  }
}

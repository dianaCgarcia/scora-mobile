import { useTranslation } from 'react-i18next'

import type { DetailField } from '../../types/models'
import { getMaxYear, MIN_YEAR } from '../../utils/validation'
import { AppTextInput } from '../AppTextInput'
import { MultiSelect } from '../MultiSelect'
import type { FieldError, FieldValue } from './fieldValues'

type DynamicFieldInputProps = {
  field: DetailField
  value: FieldValue
  onChange: (value: FieldValue) => void
  error?: FieldError
}

/** Entrada de un campo de la colección, según su tipo (doc 03, punto 2). */
export function DynamicFieldInput({
  field,
  value,
  onChange,
  error,
}: DynamicFieldInputProps) {
  const { t } = useTranslation()

  const yearRange = { min: MIN_YEAR, max: getMaxYear() }
  const common = {
    label: field.name,
    required: field.required,
    error: error && t(`fields.errors.${error}`, yearRange),
  }

  if (field.type === 'MULTI_STRING') {
    return (
      <MultiSelect
        {...common}
        canCreate
        placeholder={t('fields.chooseTags')}
        options={field.options.map((option) => option.value)}
        selected={value.tags}
        onChange={(tags) => onChange({ ...value, tags })}
      />
    )
  }

  const onChangeText = (text: string) => onChange({ ...value, text })

  switch (field.type) {
    case 'STRING':
      return (
        <AppTextInput
          {...common}
          value={value.text}
          onChangeText={onChangeText}
        />
      )
    case 'NUMBER':
      return (
        <AppTextInput
          {...common}
          icon="tag"
          // "numeric" en iOS no tiene signo menos, y el campo acepta negativos.
          keyboardType="numbers-and-punctuation"
          value={value.text}
          onChangeText={onChangeText}
        />
      )
    case 'YEAR':
      return (
        <AppTextInput
          {...common}
          icon="calendar-today"
          keyboardType="number-pad"
          maxLength={4}
          placeholder={t('fields.yearPlaceholder', yearRange)}
          value={value.text}
          onChangeText={onChangeText}
        />
      )
  }
}

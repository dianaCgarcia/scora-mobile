import { StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { spacing } from '../../theme'
import { AppTextInput } from '../AppTextInput'
import { Chip } from '../Chip'
import { FormField } from '../FormField'
import { IconButton } from '../IconButton'
import { addTag } from './fieldValues'

type TagsInputProps = {
  label: string
  tags: string[]
  pendingTag: string
  onChange: (next: { tags: string[]; pendingTag: string }) => void
  /** Etiquetas del catálogo que se pueden elegir con un toque. */
  suggestions?: string[]
  required?: boolean
  hint?: string
  error?: string
}

export function TagsInput({
  label,
  tags,
  pendingTag,
  onChange,
  suggestions = [],
  required,
  hint,
  error,
}: TagsInputProps) {
  const { t } = useTranslation()
  const available = suggestions.filter((option) => !tags.includes(option))

  const commitPendingTag = () => {
    onChange({ tags: addTag(tags, pendingTag), pendingTag: '' })
  }

  return (
    <FormField label={label} required={required} hint={hint} error={error}>
      {(tags.length > 0 || available.length > 0) && (
        <View style={styles.chips}>
          {tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              selected
              icon="close"
              accessibilityLabel={t('fields.removeTag', { tag })}
              onPress={() =>
                onChange({
                  tags: tags.filter((current) => current !== tag),
                  pendingTag,
                })
              }
            />
          ))}
          {available.map((option) => (
            <Chip
              key={option}
              label={option}
              icon="add"
              accessibilityLabel={t('fields.addTagNamed', { tag: option })}
              onPress={() => onChange({ tags: [...tags, option], pendingTag })}
            />
          ))}
        </View>
      )}

      <View style={styles.inputRow}>
        <View style={styles.input}>
          <AppTextInput
            placeholder={t('fields.addTagPlaceholder')}
            accessibilityLabel={`${label}: ${t('fields.addTagPlaceholder')}`}
            value={pendingTag}
            onChangeText={(text) => onChange({ tags, pendingTag: text })}
            onSubmitEditing={commitPendingTag}
            submitBehavior="submit"
            returnKeyType="done"
          />
        </View>
        <IconButton
          icon="add"
          label={t('fields.addTag')}
          outlined
          disabled={!pendingTag.trim()}
          onPress={commitPendingTag}
        />
      </View>
    </FormField>
  )
}

const styles = StyleSheet.create({
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  input: {
    flex: 1,
  },
})

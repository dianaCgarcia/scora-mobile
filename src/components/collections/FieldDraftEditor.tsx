import { StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { spacing } from '../../theme'
import { AppCard } from '../AppCard'
import { AppText } from '../AppText'
import { AppTextInput } from '../AppTextInput'
import { Chip } from '../Chip'
import { TagsInput } from '../dynamic/TagsInput'
import { FormField } from '../FormField'
import { IconButton } from '../IconButton'
import { SwitchRow } from '../SwitchRow'
import type { FieldDraft } from './fieldDraft'
import { fieldTypes } from './fieldTypes'

type FieldDraftEditorProps = {
  draft: FieldDraft
  onChange: (draft: FieldDraft) => void
  onRemove: () => void
  showErrors: boolean
  /** Una colección que ya tiene ítems solo admite campos opcionales nuevos. */
  canBeRequired?: boolean
}

export function FieldDraftEditor({
  draft,
  onChange,
  onRemove,
  showErrors,
  canBeRequired = true,
}: FieldDraftEditorProps) {
  const { t } = useTranslation()

  return (
    <AppCard style={styles.container}>
      <View style={styles.header}>
        <AppText variant="subtitle" numberOfLines={1} style={styles.title}>
          {draft.name.trim() || t('collectionForm.newField')}
        </AppText>
        <IconButton
          icon="close"
          label={t('collectionForm.discardField')}
          onPress={onRemove}
        />
      </View>

      <AppTextInput
        label={t('collectionForm.fieldName')}
        placeholder={t('collectionForm.fieldNamePlaceholder')}
        required
        value={draft.name}
        onChangeText={(name) => onChange({ ...draft, name })}
        error={
          showErrors && !draft.name.trim()
            ? t('fields.errors.required')
            : undefined
        }
      />

      <FormField label={t('collectionForm.fieldType')}>
        <View style={styles.types}>
          {fieldTypes.map(({ value }) => (
            <Chip
              key={value}
              label={t(`fields.types.${value}`)}
              selected={draft.type === value}
              onPress={() => onChange({ ...draft, type: value })}
            />
          ))}
        </View>
      </FormField>

      {draft.type === 'MULTI_STRING' && (
        <TagsInput
          label={t('collectionForm.options')}
          hint={t('collectionForm.optionsHint')}
          tags={draft.tags}
          pendingTag={draft.pendingTag}
          onChange={(next) => onChange({ ...draft, ...next })}
        />
      )}

      <SwitchRow
        label={t('collectionForm.required')}
        hint={canBeRequired ? undefined : t('collectionForm.requiredLocked')}
        value={draft.required}
        disabled={!canBeRequired}
        onChange={(required) => onChange({ ...draft, required })}
      />
    </AppCard>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: -spacing.sm,
    marginRight: -spacing.sm,
  },
  title: {
    flex: 1,
  },
  types: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
})

import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

import { useFeedback } from '../../context/FeedbackContext'
import { useCollectionMutations } from '../../hooks/useCollections'
import type { DetailField } from '../../types/models'
import { colors, spacing } from '../../theme'
import { AppButton } from '../AppButton'
import { AppCard } from '../AppCard'
import { AppText } from '../AppText'
import { IconButton } from '../IconButton'
import { createFieldDraft, toCreateFieldDto, type FieldDraft } from './fieldDraft'
import { FieldDraftEditor } from './FieldDraftEditor'
import { fieldTypes } from './fieldTypes'

type ExistingFieldsProps = {
  collectionId: string
  fields: DetailField[]
  hasItems: boolean
}

/** Campos de una colección ya creada: cada cambio se guarda en el momento. */
export function ExistingFields({
  collectionId,
  fields,
  hasItems,
}: ExistingFieldsProps) {
  const { t } = useTranslation()
  const { confirm, showSuccess, showError } = useFeedback()
  const { addField, removeField } = useCollectionMutations(collectionId)
  const [draft, setDraft] = useState<FieldDraft | null>(null)
  const [showErrors, setShowErrors] = useState(false)

  const closeDraft = () => {
    setDraft(null)
    setShowErrors(false)
  }

  const saveDraft = () => {
    if (!draft) return
    if (!draft.name.trim()) {
      setShowErrors(true)
      return
    }

    addField.mutate(toCreateFieldDto(draft), {
      onSuccess: () => {
        closeDraft()
        showSuccess(t('collectionForm.fieldAdded'))
      },
      onError: showError,
    })
  }

  const handleRemove = async (field: DetailField) => {
    const accepted = await confirm({
      title: t('collectionForm.deleteFieldTitle', { name: field.name }),
      message: t('collectionForm.deleteFieldMessage'),
      confirmLabel: t('common.delete'),
    })
    if (accepted) removeField.mutate(field.id, { onError: showError })
  }

  return (
    <View style={styles.container}>
      {fields.length > 0 && (
        <AppCard padding={false}>
          {fields.map((field, index) => (
            <View
              key={field.id}
              style={[styles.row, index > 0 && styles.separator]}
            >
              <MaterialIcons
                name={fieldTypes.find(({ value }) => value === field.type)?.icon}
                size={20}
                color={colors.textMuted}
              />
              <View style={styles.texts}>
                <AppText variant="subtitle" numberOfLines={1}>
                  {field.name}
                </AppText>
                <AppText variant="label" color={colors.textMuted}>
                  {t(`fields.types.${field.type}`)}
                  {field.required ? ` · ${t('collectionForm.required')}` : ''}
                </AppText>
              </View>
              <IconButton
                icon="delete-outline"
                label={t('collectionForm.deleteField', { name: field.name })}
                color={colors.roseStrong}
                disabled={removeField.isPending}
                onPress={() => void handleRemove(field)}
              />
            </View>
          ))}
        </AppCard>
      )}

      {draft ? (
        <>
          <FieldDraftEditor
            draft={draft}
            onChange={setDraft}
            onRemove={closeDraft}
            showErrors={showErrors}
            canBeRequired={!hasItems}
          />
          <AppButton
            title={t('collectionForm.saveField')}
            variant="secondary"
            size="small"
            loading={addField.isPending}
            onPress={saveDraft}
          />
        </>
      ) : (
        <AppButton
          title={t('collectionForm.addField')}
          icon="add"
          variant="secondary"
          size="small"
          onPress={() => setDraft(createFieldDraft())}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingLeft: spacing.md,
    paddingRight: spacing.xs,
    paddingVertical: spacing.sm,
  },
  separator: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  texts: {
    flex: 1,
  },
})

import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { useFeedback } from '../../context/FeedbackContext'
import { useEvaluationMutations } from '../../hooks/useItems'
import type { Evaluation, RatingConfig } from '../../types/models'
import { spacing } from '../../theme'
import { formatNumber, isValidRating } from '../../utils/rating'
import { parseDecimal } from '../../utils/validation'
import { AppButton } from '../AppButton'
import { AppCard } from '../AppCard'
import { AppTextInput } from '../AppTextInput'
import { NumericRatingInput } from '../dynamic/NumericRatingInput'
import { SimpleRatingInput } from '../dynamic/SimpleRatingInput'

const MAX_NOTES_LENGTH = 1000

type EvaluationFormProps = {
  itemId: string
  collectionId: string
  config: RatingConfig
  evaluation?: Evaluation
}

/** Crear, cambiar o borrar la evaluación propia de un ítem. */
export function EvaluationForm({
  itemId,
  collectionId,
  config,
  evaluation,
}: EvaluationFormProps) {
  const { t } = useTranslation()
  const { confirm, showSuccess, showError } = useFeedback()
  const { save, remove } = useEvaluationMutations(itemId, collectionId)

  const [like, setLike] = useState(evaluation?.simpleRating ?? null)
  const [scoreText, setScoreText] = useState(
    evaluation?.numericRating != null
      ? formatNumber(evaluation.numericRating)
      : '',
  )
  const [notes, setNotes] = useState(evaluation?.notes ?? '')

  const score = parseDecimal(scoreText)
  const canSave =
    config.ratingType === 'SIMPLE'
      ? like !== null
      : score !== null && isValidRating(score, config)

  // Se usa mutateAsync porque los callbacks de mutate no se ejecutan si el
  // componente se desmonta, y este se vuelve a montar al refrescar el ítem.
  const submit = async () => {
    try {
      await save.mutateAsync({
        ...(config.ratingType === 'SIMPLE'
          ? { simpleRating: like ?? undefined }
          : { numericRating: score ?? undefined }),
        notes: notes.trim(),
      })
      showSuccess(t('evaluation.saved'))
    } catch (error) {
      showError(error)
    }
  }

  const handleRemove = async () => {
    const accepted = await confirm({
      title: t('evaluation.deleteTitle'),
      message: t('evaluation.deleteMessage'),
      confirmLabel: t('common.delete'),
    })
    if (!accepted) return

    try {
      await remove.mutateAsync()
      showSuccess(t('evaluation.deleted'))
    } catch (error) {
      showError(error)
    }
  }

  return (
    <AppCard style={styles.container}>
      {config.ratingType === 'SIMPLE' ? (
        <SimpleRatingInput value={like} onChange={setLike} />
      ) : (
        <NumericRatingInput
          config={config}
          text={scoreText}
          onChangeText={setScoreText}
        />
      )}

      <AppTextInput
        label={t('evaluation.notes')}
        placeholder={t('evaluation.notesPlaceholder')}
        multiline
        maxLength={MAX_NOTES_LENGTH}
        value={notes}
        onChangeText={setNotes}
      />

      <View style={styles.actions}>
        <AppButton
          title={t(evaluation ? 'evaluation.update' : 'evaluation.save')}
          disabled={!canSave}
          loading={save.isPending}
          onPress={() => void submit()}
        />
        {evaluation && (
          <AppButton
            title={t('evaluation.delete')}
            variant="ghost"
            size="small"
            loading={remove.isPending}
            onPress={() => void handleRemove()}
          />
        )}
      </View>
    </AppCard>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.lg,
  },
  actions: {
    gap: spacing.xs,
  },
})

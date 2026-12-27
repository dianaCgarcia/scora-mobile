import { useState } from 'react'
import { StyleSheet } from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppButton } from '../../components/AppButton'
import { AppScreen } from '../../components/AppScreen'
import { AppTextInput } from '../../components/AppTextInput'
import { ExistingFields } from '../../components/collections/ExistingFields'
import {
  createFieldDraft,
  toCreateFieldDto,
  type FieldDraft,
} from '../../components/collections/fieldDraft'
import { FieldDraftEditor } from '../../components/collections/FieldDraftEditor'
import { RatingConfigEditor } from '../../components/collections/RatingConfigEditor'
import {
  toRatingDraft,
  toRatingDto,
  validateRatingDraft,
} from '../../components/collections/ratingDraft'
import { ScreenHeader } from '../../components/ScreenHeader'
import { Section } from '../../components/Section'
import { SkeletonList } from '../../components/Skeleton'
import { ErrorState } from '../../components/StateMessage'
import { useFeedback } from '../../context/FeedbackContext'
import {
  useCollection,
  useCollectionMutations,
  useCreateCollection,
  useDeleteCollection,
} from '../../hooks/useCollections'
import { useItems } from '../../hooks/useItems'
import { spacing } from '../../theme'
import type { CollectionDetail, Item } from '../../types/models'
import type { MainScreenProps } from '../../types/navigation'
import { MIN_COLLECTION_NAME_LENGTH } from '../../utils/validation'

type Props = MainScreenProps<'CollectionForm'>

export function CollectionFormScreen(props: Props) {
  const { collectionId } = props.route.params

  return collectionId ? (
    <EditCollectionLoader {...props} collectionId={collectionId} />
  ) : (
    <CreateCollection {...props} />
  )
}

function useCollectionBasics(collection?: CollectionDetail) {
  const { t } = useTranslation()
  const [name, setName] = useState(collection?.name ?? '')
  const [description, setDescription] = useState(collection?.description ?? '')
  const [rating, setRating] = useState(() => toRatingDraft(collection))
  const [showErrors, setShowErrors] = useState(false)

  const nameError =
    name.trim().length < MIN_COLLECTION_NAME_LENGTH
      ? t('collectionForm.nameError', { count: MIN_COLLECTION_NAME_LENGTH })
      : undefined
  const ratingError = validateRatingDraft(rating)

  return {
    name,
    setName,
    description,
    setDescription,
    rating,
    setRating,
    showErrors,
    setShowErrors,
    nameError,
    ratingError,
  }
}

function BasicsSection({
  form,
}: {
  form: ReturnType<typeof useCollectionBasics>
}) {
  const { t } = useTranslation()

  return (
    <Section title={t('collectionForm.identity')}>
      <AppTextInput
        label={t('collectionForm.name')}
        placeholder={t('collectionForm.namePlaceholder')}
        required
        value={form.name}
        onChangeText={form.setName}
        error={form.showErrors ? form.nameError : undefined}
      />
      <AppTextInput
        label={t('collectionForm.description')}
        placeholder={t('collectionForm.descriptionPlaceholder')}
        multiline
        value={form.description}
        onChangeText={form.setDescription}
      />
    </Section>
  )
}

function CreateCollection({ navigation }: Props) {
  const { t } = useTranslation()
  const { showSuccess, showWarning, showError } = useFeedback()
  const createCollection = useCreateCollection()
  const form = useCollectionBasics()
  const [fields, setFields] = useState<FieldDraft[]>([])

  const submit = () => {
    form.setShowErrors(true)
    const hasUnnamedField = fields.some((field) => !field.name.trim())
    if (form.nameError || form.ratingError || hasUnnamedField) {
      showWarning(t('errors.incompleteForm'))
      return
    }

    createCollection.mutate(
      {
        name: form.name.trim(),
        description: form.description.trim() || undefined,
        ...toRatingDto(form.rating),
        detailFields: fields.map(toCreateFieldDto),
      },
      {
        onSuccess: ({ id }) => {
          showSuccess(t('collectionForm.created'))
          navigation.replace('CollectionDetail', { collectionId: id })
        },
        onError: showError,
      },
    )
  }

  return (
    <AppScreen
      scrollable
      contentStyle={styles.content}
      header={<ScreenHeader title={t('collectionForm.createTitle')} />}
      footer={
        <AppButton
          title={t('collectionForm.create')}
          loading={createCollection.isPending}
          onPress={submit}
        />
      }
    >
      <BasicsSection form={form} />

      <Section
        title={t('collectionForm.rating')}
        description={t('collectionForm.ratingDescription')}
      >
        <RatingConfigEditor
          draft={form.rating}
          onChange={form.setRating}
          error={form.showErrors ? form.ratingError : undefined}
        />
      </Section>

      <Section
        title={t('collectionForm.fields')}
        description={t('collectionForm.fieldsDescription')}
      >
        {fields.map((field) => (
          <FieldDraftEditor
            key={field.key}
            draft={field}
            showErrors={form.showErrors}
            onChange={(next) =>
              setFields((current) =>
                current.map((item) => (item.key === next.key ? next : item)),
              )
            }
            onRemove={() =>
              setFields((current) =>
                current.filter((item) => item.key !== field.key),
              )
            }
          />
        ))}
        <AppButton
          title={t('collectionForm.addField')}
          icon="add"
          variant="secondary"
          size="small"
          onPress={() => setFields((current) => [...current, createFieldDraft()])}
        />
      </Section>
    </AppScreen>
  )
}

function EditCollectionLoader(props: Props & { collectionId: string }) {
  const { t } = useTranslation()
  const collection = useCollection(props.collectionId)
  const items = useItems(props.collectionId)

  if (collection.data && items.data) {
    return (
      <EditCollection
        {...props}
        collection={collection.data}
        items={items.data}
      />
    )
  }

  const error = collection.error ?? items.error

  return (
    <AppScreen
      scrollable
      contentStyle={styles.content}
      header={<ScreenHeader title={t('collectionForm.editTitle')} />}
    >
      {error ? (
        <ErrorState
          error={error}
          onRetry={() => {
            void collection.refetch()
            void items.refetch()
          }}
        />
      ) : (
        <SkeletonList />
      )}
    </AppScreen>
  )
}

function EditCollection({
  navigation,
  collection,
  items,
}: Props & { collection: CollectionDetail; items: Item[] }) {
  const { t } = useTranslation()
  const { confirm, showSuccess, showWarning, showError } = useFeedback()
  const { update } = useCollectionMutations(collection.id)
  const deleteCollection = useDeleteCollection(collection.id)
  const form = useCollectionBasics(collection)

  const hasEvaluations = items.some((item) => item.averageScore !== null)

  const submit = () => {
    form.setShowErrors(true)
    if (form.nameError || (!hasEvaluations && form.ratingError)) {
      showWarning(t('errors.incompleteForm'))
      return
    }

    update.mutate(
      {
        name: form.name.trim(),
        description: form.description.trim(),
        // El backend rechaza la escala si ya hay evaluaciones, aunque no cambie.
        ...(hasEvaluations ? {} : toRatingDto(form.rating)),
      },
      {
        onSuccess: () => {
          showSuccess(t('collectionForm.updated'))
          navigation.goBack()
        },
        onError: showError,
      },
    )
  }

  const handleDelete = async () => {
    const accepted = await confirm({
      title: t('collectionForm.deleteTitle', { name: collection.name }),
      message: t('collectionForm.deleteMessage'),
      confirmLabel: t('common.delete'),
    })
    if (!accepted) return

    deleteCollection.mutate(undefined, {
      onSuccess: () => {
        showSuccess(t('collectionForm.deleted'))
        navigation.popToTop()
      },
      onError: showError,
    })
  }

  return (
    <AppScreen
      scrollable
      contentStyle={styles.content}
      header={<ScreenHeader title={t('collectionForm.editTitle')} />}
      footer={
        <AppButton
          title={t('common.save')}
          loading={update.isPending}
          onPress={submit}
        />
      }
    >
      <BasicsSection form={form} />

      <Section title={t('collectionForm.rating')}>
        <RatingConfigEditor
          draft={form.rating}
          onChange={form.setRating}
          locked={hasEvaluations}
          error={form.showErrors ? form.ratingError : undefined}
        />
      </Section>

      <Section
        title={t('collectionForm.fields')}
        description={t('collectionForm.fieldsEditDescription')}
      >
        <ExistingFields
          collectionId={collection.id}
          fields={collection.detailFields}
          hasItems={items.length > 0}
        />
      </Section>

      <AppButton
        title={t('collectionForm.delete')}
        icon="delete-outline"
        variant="danger"
        loading={deleteCollection.isPending}
        onPress={() => void handleDelete()}
      />
    </AppScreen>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.xl,
    paddingTop: spacing.sm,
  },
})

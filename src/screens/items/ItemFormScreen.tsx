import { useRef, useState } from 'react'
import { StyleSheet } from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppButton } from '../../components/AppButton'
import { AppScreen } from '../../components/AppScreen'
import { AppTextInput } from '../../components/AppTextInput'
import { DynamicFieldInput } from '../../components/dynamic/DynamicFieldInput'
import {
  emptyFieldValue,
  toDetailValueInputs,
  toFieldValues,
  validateField,
} from '../../components/dynamic/fieldValues'
import { ImagePickerControl } from '../../components/items/ImagePickerControl'
import { ScreenHeader } from '../../components/ScreenHeader'
import { Section } from '../../components/Section'
import { SkeletonList } from '../../components/Skeleton'
import { ErrorState } from '../../components/StateMessage'
import { useFeedback } from '../../context/FeedbackContext'
import { useCollection } from '../../hooks/useCollections'
import { useCreateItem, useItem, useUpdateItem } from '../../hooks/useItems'
import { imageService, type UploadedImage } from '../../services/imageService'
import { spacing } from '../../theme'
import type { CollectionDetail, ItemDetail } from '../../types/models'
import type { MainScreenProps } from '../../types/navigation'
import { logger } from '../../utils/logger'

type Props = MainScreenProps<'ItemForm'>

export function ItemFormScreen(props: Props) {
  const { t } = useTranslation()
  const { collectionId, itemId } = props.route.params
  const collection = useCollection(collectionId)
  const item = useItem(itemId)
  const isReady = collection.data && (itemId === undefined || item.data)

  if (isReady) {
    return (
      <ItemForm {...props} collection={collection.data} item={item.data} />
    )
  }

  const error = collection.error ?? item.error

  return (
    <AppScreen
      scrollable
      contentStyle={styles.content}
      header={
        <ScreenHeader
          title={t(itemId ? 'itemForm.editTitle' : 'itemForm.createTitle')}
        />
      }
    >
      {error ? (
        <ErrorState
          error={error}
          onRetry={() => {
            void collection.refetch()
            if (itemId) void item.refetch()
          }}
        />
      ) : (
        <SkeletonList />
      )}
    </AppScreen>
  )
}

function ItemForm({
  navigation,
  collection,
  item,
}: Props & { collection: CollectionDetail; item?: ItemDetail }) {
  const { t } = useTranslation()
  const { showSuccess, showWarning, showError } = useFeedback()
  const createItem = useCreateItem(collection.id)
  const updateItem = useUpdateItem(collection.id)

  const [name, setName] = useState(item?.name ?? '')
  const [imageUri, setImageUri] = useState(item?.imageUrl ?? null)
  const [values, setValues] = useState(() =>
    toFieldValues(item?.detailValues ?? []),
  )
  const [showErrors, setShowErrors] = useState(false)
  const [isUploading, setIsUploading] = useState(false)

  // Si guardar el ítem falla después de subir la foto, el reintento no la
  // vuelve a subir.
  const uploaded = useRef<{ uri: string; image: UploadedImage } | null>(null)

  const nameError = !name.trim() ? t('fields.errors.required') : undefined
  const fields = collection.detailFields
  const errors = fields.map((field) =>
    validateField(field, values[field.id] ?? emptyFieldValue),
  )

  const uploadImage = async (uri: string): Promise<UploadedImage> => {
    if (uploaded.current?.uri === uri) return uploaded.current.image

    setIsUploading(true)
    try {
      const image = await imageService.upload(collection.id, uri)
      uploaded.current = { uri, image }
      return image
    } finally {
      setIsUploading(false)
    }
  }

  const submit = async () => {
    setShowErrors(true)
    if (nameError || errors.some(Boolean)) {
      showWarning(t('errors.incompleteForm'))
      return
    }

    const hasNewImage = imageUri !== null && imageUri !== item?.imageUrl
    let image: UploadedImage | undefined
    if (hasNewImage) {
      try {
        image = await uploadImage(imageUri)
      } catch (error) {
        logger.error('[ItemFormScreen] Error uploading image', error)
        showWarning(t('image.uploadFailed'))
        return
      }
    }

    const dto = {
      name: name.trim(),
      detailValues: toDetailValueInputs(fields, values),
      ...image,
    }

    if (item) {
      const removedImage = item.imageUrl !== null && imageUri === null
      updateItem.mutate(
        {
          id: item.id,
          dto: removedImage
            ? { ...dto, imageUrl: null, imagePublicId: null }
            : dto,
        },
        {
          onSuccess: () => {
            showSuccess(t('itemForm.updated'))
            navigation.goBack()
          },
          onError: showError,
        },
      )
      return
    }

    createItem.mutate(
      { collectionId: collection.id, ...dto },
      {
        onSuccess: (created) => {
          showSuccess(t('itemForm.created'))
          navigation.replace('ItemDetail', {
            collectionId: collection.id,
            itemId: created.id,
          })
        },
        onError: showError,
      },
    )
  }

  return (
    <AppScreen
      scrollable
      contentStyle={styles.content}
      header={
        <ScreenHeader
          title={t(item ? 'itemForm.editTitle' : 'itemForm.createTitle')}
        />
      }
      footer={
        <AppButton
          title={t(item ? 'common.save' : 'itemForm.create')}
          loading={isUploading || createItem.isPending || updateItem.isPending}
          onPress={() => void submit()}
        />
      }
    >
      <ImagePickerControl
        uri={imageUri}
        onChange={setImageUri}
        uploading={isUploading}
      />

      <AppTextInput
        label={t('itemForm.name')}
        required
        value={name}
        onChangeText={setName}
        error={showErrors ? nameError : undefined}
      />

      {fields.length > 0 && (
        <Section title={t('itemForm.details')}>
          {fields.map((field, index) => (
            <DynamicFieldInput
              key={field.id}
              field={field}
              value={values[field.id] ?? emptyFieldValue}
              error={showErrors ? errors[index] : undefined}
              onChange={(value) =>
                setValues((current) => ({ ...current, [field.id]: value }))
              }
            />
          ))}
        </Section>
      )}
    </AppScreen>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.lg,
    paddingTop: spacing.sm,
  },
})

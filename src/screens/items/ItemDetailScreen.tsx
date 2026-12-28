import { Pressable, RefreshControl, StyleSheet, View } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

import { AppScreen } from '../../components/AppScreen'
import { AppText } from '../../components/AppText'
import { Banner } from '../../components/Banner'
import { CoverImage } from '../../components/CoverImage'
import { DetailValueList } from '../../components/dynamic/DetailValueList'
import { IconButton } from '../../components/IconButton'
import { EvaluationForm } from '../../components/items/EvaluationForm'
import { EvaluationList } from '../../components/items/EvaluationList'
import { ScoreBadge } from '../../components/ScoreBadge'
import { ScreenHeader } from '../../components/ScreenHeader'
import { Section } from '../../components/Section'
import { SkeletonList } from '../../components/Skeleton'
import { ErrorState } from '../../components/StateMessage'
import { useFeedback } from '../../context/FeedbackContext'
import { useCollection } from '../../hooks/useCollections'
import {
  useDeleteItem,
  useItem,
  useItemEvaluations,
} from '../../hooks/useItems'
import { useManualRefresh } from '../../hooks/useManualRefresh'
import { colors, radius, spacing } from '../../theme'
import type { MainScreenProps } from '../../types/navigation'
import { canWrite } from '../../utils/permissions'

export function ItemDetailScreen({
  navigation,
  route,
}: MainScreenProps<'ItemDetail'>) {
  const { t } = useTranslation()
  const { collectionId, itemId } = route.params
  const { confirm, showSuccess, showError } = useFeedback()
  const collection = useCollection(collectionId)
  const item = useItem(itemId)
  const evaluations = useItemEvaluations(itemId)
  const deleteItem = useDeleteItem(collectionId)
  const { isRefreshing, refresh } = useManualRefresh(
    collection.refetch,
    item.refetch,
    evaluations.refetch,
  )

  if (!collection.data || !item.data) {
    const error = collection.error ?? item.error

    return (
      <AppScreen
        scrollable
        contentStyle={styles.content}
        header={<ScreenHeader />}
      >
        {error ? (
          <ErrorState error={error} onRetry={refresh} />
        ) : (
          <SkeletonList count={3} height={180} />
        )}
      </AppScreen>
    )
  }

  const { name, imageUrl, averageScore, detailValues, userEvaluation } =
    item.data
  const isEditable = canWrite(collection.data.currentUserPermission)

  const handleDelete = async () => {
    const accepted = await confirm({
      title: t('items.deleteTitle', { name }),
      message: t('items.deleteMessage'),
      confirmLabel: t('common.delete'),
    })
    if (!accepted) return

    deleteItem.mutate(itemId, {
      onSuccess: () => {
        showSuccess(t('items.deleted'))
        navigation.goBack()
      },
      onError: showError,
    })
  }

  return (
    <AppScreen
      scrollable
      contentStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={refresh}
          tintColor={colors.primary}
          colors={[colors.primary]}
        />
      }
      header={
        <ScreenHeader
          title={collection.data.name}
          actions={
            isEditable && (
              <>
                <IconButton
                  icon="edit"
                  label={t('itemForm.editTitle')}
                  onPress={() =>
                    navigation.navigate('ItemForm', { collectionId, itemId })
                  }
                />
                <IconButton
                  icon="delete-outline"
                  label={t('items.delete')}
                  color={colors.roseStrong}
                  disabled={deleteItem.isPending}
                  onPress={() => void handleDelete()}
                />
              </>
            )
          }
        />
      }
    >
      {imageUrl ? (
        <Pressable
          accessibilityRole="imagebutton"
          accessibilityLabel={t('image.viewLarge')}
          onPress={() => navigation.navigate('ImageViewer', { imageUrl, name })}
        >
          <CoverImage
            name={name}
            imageUrl={imageUrl}
            initialSize={72}
            style={styles.cover}
          />
          <View style={styles.expand}>
            <MaterialIcons name="zoom-out-map" size={20} color={colors.white} />
          </View>
        </Pressable>
      ) : (
        <CoverImage
          name={name}
          initialSize={72}
          style={styles.coverPlaceholder}
        />
      )}

      <View style={styles.heading}>
        <AppText
          variant="title"
          accessibilityRole="header"
          style={styles.name}
        >
          {name}
        </AppText>
        <ScoreBadge score={averageScore} config={collection.data} />
      </View>

      {detailValues.length > 0 && <DetailValueList values={detailValues} />}

      <Section title={t('evaluation.mine')}>
        {isEditable ? (
          <EvaluationForm
            // Al guardar o borrar, el formulario vuelve a partir de lo guardado.
            key={userEvaluation?.updatedAt ?? 'new'}
            itemId={itemId}
            collectionId={collectionId}
            config={collection.data}
            evaluation={userEvaluation}
          />
        ) : (
          <Banner message={t('evaluation.readOnly')} />
        )}
      </Section>

      <Section title={t('evaluation.all')}>
        <EvaluationList itemId={itemId} config={collection.data} />
      </Section>
    </AppScreen>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.lg,
    paddingTop: spacing.xs,
  },
  cover: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: radius.xl,
  },
  expand: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    padding: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.overlay,
  },
  coverPlaceholder: {
    width: '100%',
    height: 160,
    borderRadius: radius.xl,
  },
  heading: {
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  name: {
    flexShrink: 1,
  },
})

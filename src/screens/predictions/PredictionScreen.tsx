import { useState } from 'react'
import { StyleSheet } from 'react-native'
import { useTranslation } from 'react-i18next'

import { getErrorKey } from '../../api/errors'
import { AppButton } from '../../components/AppButton'
import { AppScreen } from '../../components/AppScreen'
import { AppText } from '../../components/AppText'
import { Banner } from '../../components/Banner'
import { ImagePickerControl } from '../../components/items/ImagePickerControl'
import { PredictionResult } from '../../components/predictions/PredictionResult'
import { ScreenHeader } from '../../components/ScreenHeader'
import { useCollection } from '../../hooks/useCollections'
import { usePrediction } from '../../hooks/usePrediction'
import { colors, spacing } from '../../theme'
import type { MainScreenProps } from '../../types/navigation'

export function PredictionScreen({
  navigation,
  route,
}: MainScreenProps<'Prediction'>) {
  const { t } = useTranslation()
  const { collectionId } = route.params
  const collection = useCollection(collectionId)
  const prediction = usePrediction(collectionId)
  const [photoUri, setPhotoUri] = useState<string | null>(null)

  const changePhoto = (uri: string | null) => {
    setPhotoUri(uri)
    // El resultado era de la foto anterior.
    prediction.reset()
  }

  return (
    <AppScreen
      scrollable
      contentStyle={styles.content}
      header={<ScreenHeader title={t('prediction.title')} />}
      footer={
        prediction.data ? undefined : (
          <AppButton
            title={t('prediction.submit')}
            icon="auto-awesome"
            disabled={photoUri === null}
            loading={prediction.isPending}
            onPress={() => {
              if (photoUri) prediction.mutate(photoUri)
            }}
          />
        )
      }
    >
      <AppText variant="bodySmall" color={colors.textMuted}>
        {t('prediction.intro', { collection: collection.data?.name ?? '' })}
      </AppText>

      <ImagePickerControl
        uri={photoUri}
        onChange={changePhoto}
        emptyLabel={t('prediction.photoEmpty')}
        disabled={prediction.isPending}
      />

      {prediction.isPending && <Banner message={t('prediction.waiting')} />}
      {prediction.error && (
        <Banner tone="error" message={t(getErrorKey(prediction.error))} />
      )}
      {prediction.data && (
        <PredictionResult
          prediction={prediction.data}
          onOpenItem={(itemId) =>
            navigation.navigate('ItemDetail', { collectionId, itemId })
          }
        />
      )}
    </AppScreen>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.md,
    paddingTop: spacing.sm,
  },
})

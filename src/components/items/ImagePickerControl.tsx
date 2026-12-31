import { useState } from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import {
  launchCameraAsync,
  launchImageLibraryAsync,
  requestCameraPermissionsAsync,
  type ImagePickerOptions,
} from 'expo-image-picker'
import { useTranslation } from 'react-i18next'

import { useFeedback } from '../../context/FeedbackContext'
import { imageService } from '../../services/imageService'
import { colors, radius, spacing } from '../../theme'
import { logger } from '../../utils/logger'
import { AppButton } from '../AppButton'
import { AppText } from '../AppText'
import { CoverImage } from '../CoverImage'
import { IconButton } from '../IconButton'

const pickerOptions: ImagePickerOptions = { mediaTypes: ['images'] }

type ImagePickerControlProps = {
  /** URL remota o URI local de la imagen elegida. */
  uri: string | null
  onChange: (uri: string | null) => void
  /** La imagen se está subiendo. */
  uploading?: boolean
  /** Texto cuando no hay foto. */
  emptyLabel?: string
  disabled?: boolean
}

export function ImagePickerControl({
  uri,
  onChange,
  uploading = false,
  emptyLabel,
  disabled = false,
}: ImagePickerControlProps) {
  const { t } = useTranslation()
  const { showWarning } = useFeedback()
  const [isProcessing, setIsProcessing] = useState(false)
  const isBusy = isProcessing || uploading

  const pick = async (source: 'camera' | 'library') => {
    try {
      if (source === 'camera') {
        const { granted } = await requestCameraPermissionsAsync()
        if (!granted) {
          showWarning(t('image.cameraDenied'))
          return
        }
      }

      const result =
        source === 'camera'
          ? await launchCameraAsync(pickerOptions)
          : await launchImageLibraryAsync(pickerOptions)
      if (result.canceled) return

      setIsProcessing(true)
      onChange(await imageService.optimize(result.assets[0]))
    } catch (error) {
      logger.error('[ImagePickerControl] Error picking image', error)
      showWarning(t('image.failed'))
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <View style={styles.container}>
      <View
        // En Android, quitarle el borde a una vista con overflow "hidden" deja
        // de dibujar su contenido. Con una key por estado, cada uno usa su
        // propia vista y la foto elegida se ve.
        key={uri ? 'photo' : 'empty'}
        style={[styles.preview, !uri && styles.dropzone]}
      >
        {uri ? (
          <CoverImage
            name={t('image.preview')}
            imageUrl={uri}
            style={StyleSheet.absoluteFill}
          />
        ) : (
          <>
            <MaterialIcons
              name="add-photo-alternate"
              size={36}
              color={colors.primary}
            />
            <AppText variant="bodySmall" color={colors.textMuted}>
              {emptyLabel ?? t('image.empty')}
            </AppText>
          </>
        )}

        {uri && !isBusy && !disabled && (
          <View style={styles.remove}>
            <IconButton
              icon="close"
              label={t('image.remove')}
              outlined
              onPress={() => onChange(null)}
            />
          </View>
        )}

        {isBusy && (
          <View style={styles.busy}>
            <ActivityIndicator color={colors.white} size="large" />
            <AppText variant="bodySmall" color={colors.white}>
              {t(uploading ? 'image.uploading' : 'image.processing')}
            </AppText>
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <View style={styles.action}>
          <AppButton
            title={t('image.library')}
            icon="photo-library"
            variant="secondary"
            size="small"
            disabled={isBusy || disabled}
            onPress={() => void pick('library')}
          />
        </View>
        <View style={styles.action}>
          <AppButton
            title={t('image.camera')}
            icon="photo-camera"
            variant="secondary"
            size="small"
            disabled={isBusy || disabled}
            onPress={() => void pick('camera')}
          />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  preview: {
    aspectRatio: 4 / 3,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    overflow: 'hidden',
    borderRadius: radius.lg,
  },
  dropzone: {
    aspectRatio: 2,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.primaryBorder,
    backgroundColor: colors.primarySoft,
  },
  remove: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
  },
  busy: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.overlay,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  action: {
    flex: 1,
  },
})

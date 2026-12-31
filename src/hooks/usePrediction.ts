import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { imageService } from '../services/imageService'
import { predictionsService } from '../services/predictionsService'
import { queryKeys } from './queryKeys'

/** Estima si el ítem de una foto le va a gustar a la persona. */
export function usePrediction(collectionId: string) {
  const { i18n } = useTranslation()

  return useMutation({
    mutationKey: queryKeys.prediction,
    mutationFn: async (photoUri: string) =>
      predictionsService.predict({
        collectionId,
        imageBase64: await imageService.toBase64(photoUri),
        mediaType: 'image/jpeg',
        language: i18n.language === 'es' ? 'es' : 'en',
      }),
  })
}

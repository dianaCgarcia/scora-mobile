import { ImageManipulator, SaveFormat } from 'expo-image-manipulator'
import type { ImagePickerAsset } from 'expo-image-picker'

import { api } from '../api/client'
import { endpoints } from '../api/endpoints'
import type { PresignedUpload } from '../types/dtos'
import { putFile } from './putFile'

const MAX_WIDTH = 1080
const QUALITY = 0.8
const CONTENT_TYPE = 'image/jpeg'

export interface UploadedImage {
  imageUrl: string
  imagePublicId: string
}

export const imageService = {
  /** Achica y comprime la foto antes de subirla. Devuelve la URI local. */
  async optimize(asset: ImagePickerAsset): Promise<string> {
    const context = ImageManipulator.manipulate(asset.uri)
    if (asset.width > MAX_WIDTH) {
      context.resize({ width: MAX_WIDTH })
    }

    const image = await context.renderAsync()
    const result = await image.saveAsync({
      compress: QUALITY,
      format: SaveFormat.JPEG,
    })

    return result.uri
  },

  /** Sube la imagen directo a R2 con una URL firmada por el backend. */
  async upload(collectionId: string, fileUri: string): Promise<UploadedImage> {
    const { data } = await api.post<PresignedUpload>(
      endpoints.uploads.presign,
      { collectionId, contentType: CONTENT_TYPE },
    )

    const status = await putFile(data.uploadUrl, fileUri, CONTENT_TYPE)
    if (status < 200 || status >= 300) {
      throw new Error(`La subida de la imagen respondió ${status}`)
    }

    return { imageUrl: data.publicUrl, imagePublicId: data.key }
  },
}

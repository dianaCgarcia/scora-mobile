import type {
  DetailFieldType,
  Language,
  Permission,
  RatingType,
  User,
} from './models'

export interface LoginDto {
  email: string
  password: string
}

export interface RegisterDto extends LoginDto {
  username?: string
  language?: Language
}

export interface AuthResponse {
  token: string
  user: User
}

export interface CreateDetailFieldDto {
  name: string
  type: DetailFieldType
  required?: boolean
  options?: string[]
}

export interface CreateCollectionDto {
  name: string
  description?: string
  ratingType: RatingType
  numericMin?: number
  numericMax?: number
  allowDecimals?: boolean
  detailFields?: CreateDetailFieldDto[]
}

export type UpdateCollectionDto = Partial<
  Omit<CreateCollectionDto, 'detailFields'>
>

export interface AddMemberDto {
  email: string
  permission: Permission
}

export interface DetailValueInput {
  fieldId: string
  valueString?: string
  valueStringArray?: string[]
  valueNumber?: number
}

export interface UpdateItemDto {
  name?: string
  // Van siempre juntos. Los dos en null quitan la imagen.
  imageUrl?: string | null
  imagePublicId?: string | null
  detailValues?: DetailValueInput[]
}

export interface CreateItemDto {
  collectionId: string
  name: string
  imageUrl?: string
  imagePublicId?: string
  detailValues?: DetailValueInput[]
}

export interface UpsertEvaluationDto {
  itemId: string
  simpleRating?: boolean
  numericRating?: number
  notes?: string
}

export interface PresignedUpload {
  uploadUrl: string
  key: string
  publicUrl: string
  expiresIn: number
}

export interface PredictionDto {
  collectionId: string
  /** Sin el prefijo data:. */
  imageBase64: string
  mediaType: 'image/jpeg'
  /** Idioma de la explicación. */
  language: 'es' | 'en'
}

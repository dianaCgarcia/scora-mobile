export type Permission = 'READ' | 'WRITE'
export type Role = Permission | 'OWNER'
export type RatingType = 'SIMPLE' | 'NUMERIC'
export type DetailFieldType = 'STRING' | 'MULTI_STRING' | 'NUMBER' | 'YEAR'
export type Language = 'EN' | 'ES'

export interface User {
  id: string
  email: string | null
  username: string | null
  language: Language
  createdAt: string
  updatedAt: string
}

export type UserSummary = Pick<User, 'id' | 'email' | 'username'>

export interface DetailOption {
  id: string
  value: string
  fieldId: string
}

export interface DetailField {
  id: string
  name: string
  type: DetailFieldType
  required: boolean
  collectionId: string
  options: DetailOption[]
  createdAt: string
}

export interface CollectionMember {
  id: string
  permission: Permission
  userId: string
  collectionId: string
  user: UserSummary
}

export interface RatingConfig {
  ratingType: RatingType
  numericMin: number | null
  numericMax: number | null
  allowDecimals: boolean | null
}

interface CollectionBase extends RatingConfig {
  id: string
  name: string
  description: string | null
  ownerId: string
  createdAt: string
  updatedAt: string
}

/** Elemento de GET /collections */
export interface CollectionSummary extends CollectionBase {
  itemCount: number
  role: Role
}

/** Respuesta de GET /collections/:id */
export interface CollectionDetail extends CollectionBase {
  owner: UserSummary
  members: CollectionMember[]
  detailFields: DetailField[]
  currentUserPermission: Role
}

export interface DetailValue {
  id: string
  itemId: string
  fieldId: string
  valueString: string | null
  valueStringArray: string[]
  valueNumber: number | null
  /** Sin las opciones: están en el detalle de la colección. */
  field: Omit<DetailField, 'options'>
}

export interface Item {
  id: string
  name: string
  imageUrl: string | null
  imagePublicId: string | null
  /** NUMERIC: promedio. SIMPLE: porcentaje de Me gusta (0 a 100). */
  averageScore: number | null
  collectionId: string
  createdAt: string
  updatedAt: string
  detailValues: DetailValue[]
}

export interface Evaluation {
  id: string
  userId: string
  itemId: string
  simpleRating: boolean | null
  numericRating: number | null
  notes: string | null
  createdAt: string
  updatedAt: string
}

/** Respuesta de GET /items/:id */
export interface ItemDetail extends Item {
  userEvaluation?: Evaluation
}

/** Elemento de GET /evaluations/item/:itemId */
export interface EvaluationWithUser extends Evaluation {
  user: Pick<User, 'id' | 'username'>
}

export type RatedItem = Pick<Item, 'id' | 'name'> &
  Pick<Evaluation, 'simpleRating' | 'numericRating'>

/** Respuesta de POST /predictions */
export interface Prediction {
  /** false si la foto no permite reconocer el ítem: solo vale reason. */
  identified: boolean
  name: string
  description: string
  verdict: 'LIKE' | 'UNSURE' | 'DISLIKE'
  confidence: 'LOW' | 'MEDIUM' | 'HIGH'
  /** En la escala de la colección. null en las de Me gusta. */
  predictedRating: number | null
  reason: string
  alreadyRated: RatedItem | null
  similarItems: RatedItem[]
}

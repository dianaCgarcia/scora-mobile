import type { NativeStackScreenProps } from '@react-navigation/native-stack'

import type { ItemFilters } from '../utils/itemFilters'

export type AuthStackParamList = {
  Home: undefined
  Login: undefined
  Register: undefined
}

export type MainStackParamList = {
  Collections: undefined
  /** Sin collectionId crea una colección nueva; con collectionId la edita. */
  CollectionForm: { collectionId?: string }
  CollectionDetail: { collectionId: string; filters?: ItemFilters }
  ItemFilters: { collectionId: string; filters: ItemFilters }
  Members: { collectionId: string }
  /** Sin itemId crea un ítem nuevo; con itemId lo edita. */
  ItemForm: { collectionId: string; itemId?: string }
  ItemDetail: { collectionId: string; itemId: string }
  Prediction: { collectionId: string }
  ImageViewer: { imageUrl: string; name: string }
  Account: undefined
}

export type AuthScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>

export type MainScreenProps<T extends keyof MainStackParamList> =
  NativeStackScreenProps<MainStackParamList, T>

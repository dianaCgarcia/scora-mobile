import type { NativeStackScreenProps } from '@react-navigation/native-stack'

export type AuthStackParamList = {
  Home: undefined
  Login: undefined
  Register: undefined
}

export type MainStackParamList = {
  Collections: undefined
  /** Sin collectionId crea una colección nueva; con collectionId la edita. */
  CollectionForm: { collectionId?: string }
  CollectionDetail: { collectionId: string }
  Members: { collectionId: string }
  /** Sin itemId crea un ítem nuevo; con itemId lo edita. */
  ItemForm: { collectionId: string; itemId?: string }
  ItemDetail: { collectionId: string; itemId: string }
  Account: undefined
}

export type AuthScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>

export type MainScreenProps<T extends keyof MainStackParamList> =
  NativeStackScreenProps<MainStackParamList, T>

import type { NativeStackNavigationProp } from '@react-navigation/native-stack'

export type RootStackParamList = {
  Home: undefined
  Collections: undefined
  Login: undefined
}

export type RootNavigationProp = NativeStackNavigationProp<RootStackParamList>
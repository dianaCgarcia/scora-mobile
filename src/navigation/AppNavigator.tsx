import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { CollectionScreen } from '../screens/CollectionScreen'

import type { RootStackParamList } from '../types/navigation'

const Stack = createNativeStackNavigator<RootStackParamList>()

export function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, }}>
      <Stack.Screen name="Collections" component={CollectionScreen}/>
    </Stack.Navigator>
  )
}
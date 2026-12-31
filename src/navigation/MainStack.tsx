import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { AccountScreen } from '../screens/account/AccountScreen'
import { CollectionDetailScreen } from '../screens/collections/CollectionDetailScreen'
import { CollectionFormScreen } from '../screens/collections/CollectionFormScreen'
import { CollectionsScreen } from '../screens/collections/CollectionsScreen'
import { MembersScreen } from '../screens/collections/MembersScreen'
import { ImageViewerScreen } from '../screens/items/ImageViewerScreen'
import { ItemDetailScreen } from '../screens/items/ItemDetailScreen'
import { ItemFiltersScreen } from '../screens/items/ItemFiltersScreen'
import { ItemFormScreen } from '../screens/items/ItemFormScreen'
import { PredictionScreen } from '../screens/predictions/PredictionScreen'
import type { MainStackParamList } from '../types/navigation'

const Stack = createNativeStackNavigator<MainStackParamList>()

export function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Collections" component={CollectionsScreen} />
      <Stack.Screen name="CollectionForm" component={CollectionFormScreen} />
      <Stack.Screen name="CollectionDetail" component={CollectionDetailScreen} />
      <Stack.Screen name="Members" component={MembersScreen} />
      <Stack.Screen name="ItemForm" component={ItemFormScreen} />
      <Stack.Screen name="ItemDetail" component={ItemDetailScreen} />
      <Stack.Screen name="ItemFilters" component={ItemFiltersScreen} />
      <Stack.Screen name="Prediction" component={PredictionScreen} />
      <Stack.Screen
        name="ImageViewer"
        component={ImageViewerScreen}
        options={{ animation: 'fade' }}
      />
      <Stack.Screen name="Account" component={AccountScreen} />
    </Stack.Navigator>
  )
}

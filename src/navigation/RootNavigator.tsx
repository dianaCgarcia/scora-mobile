import { NavigationContainer } from '@react-navigation/native'
import { AuthNavigator } from './PublicNavigator'
import { AppNavigator } from './AppNavigator'
import { useAuth } from '../context/AuthContext'

export function RootNavigator() {
  const {
    isLoading,
    isAuthenticated,
  } = useAuth()

  if (isLoading) {
    return null
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? ( <AppNavigator /> ) : ( <AuthNavigator /> )}
    </NavigationContainer>
  )
}
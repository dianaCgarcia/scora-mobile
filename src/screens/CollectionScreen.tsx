import { Button, StyleSheet, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useAuth } from '../context/AuthContext'
import { logger } from '../utils/logger'

export function CollectionScreen() {
	const navigation = useNavigation()
	const { logout } = useAuth()

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      logger.error('[CollectionScreen] Logout failed', error)
    }
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Collections</Text>

      <Button
        title="Go Back"
        onPress={() => navigation.goBack()}
      />
      <Button
        title="Logout"
        onPress={handleLogout}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#fff',
    marginTop: 12,
    fontSize: 18,
  },
})
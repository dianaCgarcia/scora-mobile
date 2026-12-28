import Constants from 'expo-constants'
import { Platform } from 'react-native'

const API_PORT = 3000

/**
 * En desarrollo, el backend corre en la misma computadora que sirve la app, así
 * que se usa la dirección desde la que la app se cargó.
 */
function getDevApiUrl(): string | undefined {
  if (!__DEV__) return undefined

  const host =
    Platform.OS === 'web'
      ? window.location.hostname
      : Constants.expoConfig?.hostUri?.split(':')[0]
  if (!host) return undefined

  // Dentro del emulador de Android, localhost es el propio emulador.
  const isLoopback = host === 'localhost' || host === '127.0.0.1'
  const apiHost = Platform.OS === 'android' && isLoopback ? '10.0.2.2' : host

  return `http://${apiHost}:${API_PORT}/api`
}

const apiUrl = process.env.EXPO_PUBLIC_API_URL || getDevApiUrl()

if (!apiUrl) {
  throw new Error('Falta EXPO_PUBLIC_API_URL. Ver "Configuración" en README.md')
}

export const env = { apiUrl }

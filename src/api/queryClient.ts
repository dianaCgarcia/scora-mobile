import { AppState, Platform } from 'react-native'
import {
  focusManager,
  MutationCache,
  QueryClient,
} from '@tanstack/react-query'

import { getErrorStatus, isTimeout } from './errors'

const MAX_RETRIES = 2

export const queryClient = new QueryClient({
  mutationCache: new MutationCache({
    onError: (error) => {
      // El rol cambió o algo ya no existe: se vuelve a pedir todo para que la
      // pantalla muestre el estado real.
      const status = getErrorStatus(error)
      if (status === 403 || status === 404) {
        void queryClient.invalidateQueries()
      }
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: (failureCount, error) => {
        const status = getErrorStatus(error)
        const isClientError = status !== undefined && status < 500
        // Tras un timeout ya se esperó bastante: mejor mostrar el error.
        return (
          !isClientError && !isTimeout(error) && failureCount < MAX_RETRIES
        )
      },
    },
  },
})

// React Native no tiene el evento de foco del navegador: se actualiza al volver
// a la app.
if (Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => {
    focusManager.setFocused(state === 'active')
  })
}

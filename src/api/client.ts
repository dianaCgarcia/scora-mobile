import axios, { isAxiosError } from 'axios'

import { env } from '../config/env'

// El servidor gratuito se duerme sin uso y tarda cerca de un minuto en despertar.
const TIMEOUT_MS = 90_000

export const api = axios.create({
  baseURL: env.apiUrl,
  timeout: TIMEOUT_MS,
})

let authToken: string | null = null
let onSessionExpired: (() => void) | null = null

export function setAuthToken(token: string | null) {
  authToken = token
}

export function setSessionExpiredHandler(handler: (() => void) | null) {
  onSessionExpired = handler
}

api.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`
  }

  return config
})

api.interceptors.response.use(undefined, (error: unknown) => {
  // Solo cuenta como sesión vencida si el 401 es del token actual: el login con
  // credenciales incorrectas también responde 401, pero no lleva token.
  if (
    isAxiosError(error) &&
    error.response?.status === 401 &&
    authToken &&
    error.config?.headers.Authorization === `Bearer ${authToken}`
  ) {
    onSessionExpired?.()
  }

  return Promise.reject(error)
})

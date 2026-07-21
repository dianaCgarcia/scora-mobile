import axios from 'axios'
import { env } from '../config/env'
import { tokenStorage } from './tokenStorage'
import { logger } from '../utils/logger'

export const api = axios.create({
  baseURL: env.apiUrl,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  async (config) => {
    const token =
      await tokenStorage.getToken()

    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`

      logger.info(
        '[API] Authorization header attached',
      )
    } else {
      logger.warn(
        '[API] No token found',
      )
    }

    return config
  },
)
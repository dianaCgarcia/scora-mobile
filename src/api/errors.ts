import { isAxiosError } from 'axios'

import type { en } from '../i18n/locales/en'

type ErrorKey = `errors.${keyof typeof en.errors}`

// Los mensajes del backend mezclan inglés y español, así que la app los traduce
// a sus propias claves en vez de mostrarlos tal cual.
const KEY_BY_API_MESSAGE: Record<string, ErrorKey> = {
  'Email already registered': 'errors.emailTaken',
  'Email already in use': 'errors.emailTaken',
  'Username already registered': 'errors.usernameTaken',
  'Username already in use': 'errors.usernameTaken',
  'Item name already exists in this collection': 'errors.itemNameTaken',
  'No existe ningún usuario registrado con ese email': 'errors.memberNotFound',
  'No podés invitarte a vos mismo': 'errors.memberIsSelf',
  'Ese usuario ya es miembro de la colección': 'errors.memberExists',
  'Predictions are not configured': 'errors.predictionNotConfigured',
  'Not enough evaluations to predict': 'errors.predictionNeedsRatings',
  'Daily prediction limit reached': 'errors.predictionLimit',
  'The prediction could not be completed': 'errors.predictionFailed',
}

const KEY_BY_STATUS: Record<number, ErrorKey> = {
  400: 'errors.invalidData',
  401: 'errors.sessionExpired',
  403: 'errors.forbidden',
  404: 'errors.notFound',
}

export function getErrorStatus(error: unknown): number | undefined {
  return isAxiosError(error) ? error.response?.status : undefined
}

export function isTimeout(error: unknown): boolean {
  return isAxiosError(error) && error.code === 'ECONNABORTED'
}

/** Clave de i18n que describe el error. */
export function getErrorKey(error: unknown): ErrorKey {
  if (!isAxiosError(error)) return 'errors.unexpected'
  if (!error.response) return 'errors.network'

  const data: unknown = error.response.data
  const message =
    typeof data === 'object' && data !== null && 'message' in data
      ? data.message
      : undefined

  if (typeof message === 'string' && message in KEY_BY_API_MESSAGE) {
    return KEY_BY_API_MESSAGE[message]
  }

  return KEY_BY_STATUS[error.response.status] ?? 'errors.unexpected'
}

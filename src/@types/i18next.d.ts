import 'i18next'

import type { en } from '../i18n/locales/en'

// Hace que t() rechace en compilación las claves que no existen.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation'
    resources: { translation: typeof en }
  }
}

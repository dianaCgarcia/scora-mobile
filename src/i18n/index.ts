import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { getLocales } from 'expo-localization'

import { storage } from '../services/storage'
import { logger } from '../utils/logger'
import { en } from './locales/en'
import { es } from './locales/es'

export type AppLanguage = 'en' | 'es'

const LANGUAGE_KEY = 'app_language'

const deviceLanguage: AppLanguage =
  getLocales()[0]?.languageCode === 'es' ? 'es' : 'en'

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
  },
  lng: deviceLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

/** Aplica el idioma que la persona eligió la última vez, si eligió uno. */
export async function restoreLanguage(): Promise<void> {
  try {
    const saved = await storage.get(LANGUAGE_KEY)
    if (saved === 'en' || saved === 'es') {
      await i18n.changeLanguage(saved)
    }
  } catch (error) {
    logger.error('[i18n] Error restoring language', error)
  }
}

export async function setLanguage(language: AppLanguage): Promise<void> {
  await i18n.changeLanguage(language)

  try {
    await storage.set(LANGUAGE_KEY, language)
  } catch (error) {
    logger.error('[i18n] Error saving language', error)
  }
}

export default i18n

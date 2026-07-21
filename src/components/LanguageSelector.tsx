import React from 'react'
import {
  Pressable,
  StyleSheet,
  View,
} from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppText } from './AppText'
import { colors, radius, spacing } from '../theme'

export function LanguageSelector() {
  const { i18n } = useTranslation()

  const currentLanguage = i18n.language

  const changeLanguage = (language: 'es' | 'en') => {
    if (language === currentLanguage) {
      return
    }

    i18n.changeLanguage(language)
  }

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => changeLanguage('es')}
        hitSlop={8}
      >
        <AppText
          variant="label"
          style={[
            styles.language,
            currentLanguage === 'es' && styles.activeLanguage,
          ]}
        >
          ES
        </AppText>
      </Pressable>

      <AppText style={styles.separator}>
        |
      </AppText>

      <Pressable
        onPress={() => changeLanguage('en')}
        hitSlop={8}
      >
        <AppText
          variant="label"
          style={[
            styles.language,
            currentLanguage === 'en' && styles.activeLanguage,
          ]}
        >
          EN
        </AppText>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: colors.surfaceContainerLow,
    borderColor: colors.outlineVariant,
    borderWidth: 1,

    borderRadius: radius.full,

    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },

  language: {
    color: colors.textMuted,
    fontWeight: '500',
  },

  activeLanguage: {
    color: colors.primary,
    fontWeight: '700',
  },

  separator: {
    color: colors.outlineVariant,
    marginHorizontal: spacing.sm,
  },
})
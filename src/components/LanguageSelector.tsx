import { Pressable, StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { setLanguage, type AppLanguage } from '../i18n'
import { colors, radius } from '../theme'
import { AppText } from './AppText'

const languages: { value: AppLanguage; label: string; name: string }[] = [
  { value: 'es', label: 'ES', name: 'Español' },
  { value: 'en', label: 'EN', name: 'English' },
]

export function LanguageSelector() {
  const { i18n } = useTranslation()

  return (
    <View style={styles.container}>
      {languages.map(({ value, label, name }) => {
        const isSelected = i18n.language === value

        return (
          <Pressable
            key={value}
            accessibilityRole="button"
            accessibilityLabel={name}
            accessibilityState={{ selected: isSelected }}
            hitSlop={6}
            onPress={() => void setLanguage(value)}
            style={[styles.option, isSelected && styles.selected]}
          >
            <AppText
              variant="label"
              color={isSelected ? colors.white : colors.textMuted}
            >
              {label}
            </AppText>
          </Pressable>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 3,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  option: {
    minWidth: 38,
    alignItems: 'center',
    paddingVertical: 7,
    borderRadius: radius.full,
  },
  selected: {
    backgroundColor: colors.primary,
  },
})

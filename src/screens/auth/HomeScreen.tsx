import { StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppButton } from '../../components/AppButton'
import { AppLogo } from '../../components/AppLogo'
import { AppScreen } from '../../components/AppScreen'
import { AppText } from '../../components/AppText'
import { CollectionShowcase } from '../../components/home/CollectionShowcase'
import { FeatureList } from '../../components/home/FeatureList'
import { LanguageSelector } from '../../components/LanguageSelector'
import { colors, spacing } from '../../theme'
import type { AuthScreenProps } from '../../types/navigation'

export function HomeScreen({ navigation }: AuthScreenProps<'Home'>) {
  const { t } = useTranslation()

  return (
    <AppScreen
      scrollable
      contentStyle={styles.content}
      header={
        <View style={styles.header}>
          <AppLogo />
          <LanguageSelector />
        </View>
      }
      footer={
        <View style={styles.actions}>
          <AppButton
            title={t('home.getStarted')}
            onPress={() => navigation.navigate('Register')}
          />
          <AppButton
            title={t('home.haveAccount')}
            variant="ghost"
            size="small"
            onPress={() => navigation.navigate('Login')}
          />
        </View>
      }
    >
      <View style={styles.intro}>
        <AppText variant="display" accessibilityRole="header">
          {t('home.title')}
        </AppText>
        <AppText color={colors.textMuted}>{t('home.description')}</AppText>
      </View>

      <CollectionShowcase />
      <FeatureList />
    </AppScreen>
  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  content: {
    gap: spacing.xl,
    paddingTop: spacing.md,
  },
  intro: {
    gap: 12,
  },
  actions: {
    gap: spacing.xs,
  },
})

import { StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppButton } from '../../components/AppButton'
import { AppCard } from '../../components/AppCard'
import { AppScreen } from '../../components/AppScreen'
import { AppText } from '../../components/AppText'
import { Avatar } from '../../components/Avatar'
import { LanguageSelector } from '../../components/LanguageSelector'
import { ScreenHeader } from '../../components/ScreenHeader'
import { useAuth } from '../../context/AuthContext'
import { useFeedback } from '../../context/FeedbackContext'
import { colors, spacing } from '../../theme'
import { getDisplayName } from '../../utils/user'

export function AccountScreen() {
  const { t } = useTranslation()
  const { user, signOut } = useAuth()
  const { confirm } = useFeedback()

  if (!user) return null

  const name = getDisplayName(user)

  const handleSignOut = async () => {
    const accepted = await confirm({
      title: t('account.signOutTitle'),
      message: t('account.signOutMessage'),
      confirmLabel: t('account.signOut'),
    })
    if (accepted) await signOut()
  }

  return (
    <AppScreen
      scrollable
      contentStyle={styles.content}
      header={<ScreenHeader title={t('account.title')} />}
    >
      <AppCard style={styles.profile}>
        <Avatar name={name} size={56} />
        <View style={styles.texts}>
          <AppText variant="heading" numberOfLines={1}>
            {name}
          </AppText>
          <AppText variant="bodySmall" color={colors.textMuted}>
            {user.email}
          </AppText>
        </View>
      </AppCard>

      <AppCard style={styles.setting}>
        <AppText variant="subtitle" style={styles.texts}>
          {t('account.language')}
        </AppText>
        <LanguageSelector />
      </AppCard>

      <AppButton
        title={t('account.signOut')}
        icon="logout"
        variant="danger"
        onPress={() => void handleSignOut()}
      />
    </AppScreen>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.md,
    paddingTop: spacing.sm,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  setting: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  texts: {
    flex: 1,
  },
})

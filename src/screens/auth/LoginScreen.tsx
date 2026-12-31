import { useRef, useState } from 'react'
import { StyleSheet, View, type TextInputInstance } from 'react-native'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { getErrorKey, getErrorStatus } from '../../api/errors'
import { AppButton } from '../../components/AppButton'
import { AppLogo } from '../../components/AppLogo'
import { AppScreen } from '../../components/AppScreen'
import { AppText } from '../../components/AppText'
import { AppTextInput } from '../../components/AppTextInput'
import { Banner } from '../../components/Banner'
import { LanguageSelector } from '../../components/LanguageSelector'
import { ScreenHeader } from '../../components/ScreenHeader'
import { useAuth } from '../../context/AuthContext'
import { authService } from '../../services/authService'
import { colors, spacing } from '../../theme'
import type { AuthScreenProps } from '../../types/navigation'
import { isEmail } from '../../utils/validation'

export function LoginScreen({ navigation }: AuthScreenProps<'Login'>) {
  const { t } = useTranslation()
  const { signIn, sessionExpired } = useAuth()
  const passwordRef = useRef<TextInputInstance>(null)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showErrors, setShowErrors] = useState(false)

  const login = useMutation({
    mutationFn: async () =>
      signIn(await authService.login({ email: email.trim(), password })),
  })

  const emailError = !isEmail(email.trim()) ? t('auth.errors.email') : undefined
  const passwordError = !password ? t('auth.errors.password') : undefined

  const submit = () => {
    setShowErrors(true)
    if (emailError || passwordError) return
    login.mutate()
  }

  const loginError =
    login.error &&
    t(
      getErrorStatus(login.error) === 401
        ? 'auth.errors.credentials'
        : getErrorKey(login.error),
    )

  return (
    <AppScreen
      scrollable
      contentStyle={styles.content}
      header={<ScreenHeader actions={<LanguageSelector />} />}
    >
      <View style={styles.intro}>
        <AppLogo variant="complete" height={112} />
        <AppText variant="title" align="center" accessibilityRole="header">
          {t('auth.loginTitle')}
        </AppText>
        <AppText color={colors.textMuted} align="center">
          {t('auth.loginSubtitle')}
        </AppText>
      </View>

      {loginError ? (
        <Banner tone="error" message={loginError} />
      ) : (
        sessionExpired && (
          <Banner tone="info" message={t('errors.sessionExpired')} />
        )
      )}

      <AppTextInput
        label={t('auth.email')}
        icon="mail-outline"
        placeholder={t('auth.emailPlaceholder')}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        keyboardType="email-address"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
        error={showErrors ? emailError : undefined}
      />

      <AppTextInput
        ref={passwordRef}
        label={t('auth.password')}
        icon="lock-outline"
        password
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
        autoComplete="current-password"
        returnKeyType="go"
        onSubmitEditing={submit}
        error={showErrors ? passwordError : undefined}
      />

      <AppButton
        title={t('auth.login')}
        onPress={submit}
        loading={login.isPending}
      />

      <AppButton
        title={t('auth.goToRegister')}
        variant="ghost"
        size="small"
        onPress={() => navigation.replace('Register')}
      />
    </AppScreen>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: 20,
  },
  intro: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingBottom: spacing.sm,
  },
})
